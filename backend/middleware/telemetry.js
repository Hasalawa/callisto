/**
 * Callisto Platform - Real-time host server telemetry + lightweight firewall.
 *
 * Uses only Node.js built-ins (os, fs, process) so it works locally (Windows/macOS/Linux),
 * in Docker, and on Vercel's Linux serverless runtime.
 */
const os = require('os');
const fs = require('fs');

// --------------------------------------------------------------------------
// Application-level counters (always available)
// --------------------------------------------------------------------------
const appCounters = {
    requests: 0,
    bytesIn: 0,
    bytesOut: 0,
};

const recentClients = new Map(); // clientKey -> last seen timestamp
const ACTIVE_CLIENT_WINDOW_MS = 60 * 1000; // 60s live presence window

const threatLog = []; // newest first
const MAX_THREAT_LOG = 50;
let threatId = 0;

const rateBuckets = new Map(); // `${scope}:${ip}` -> { count, windowStart }

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------
function readFileSafe(filePath) {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch {
        return null;
    }
}

function getClientIp(req) {
    const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'];
    const ip = forwarded
        ? String(forwarded).split(',')[0].trim()
        : (req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown');
    return String(ip).replace(/^::ffff:/, '');
}

function getClientKey(req, ip) {
    const nodeHeader = req.headers['x-callisto-node'];
    if (nodeHeader && typeof nodeHeader === 'string') {
        const cleaned = nodeHeader.trim().slice(0, 64);
        if (cleaned) return `node:${cleaned}`;
    }
    const ua = String(req.headers['user-agent'] || '').slice(0, 48);
    return `ip:${ip}|${ua}`;
}

// Mask the last part of the IP so visitor addresses are never exposed publicly.
function maskIp(ip) {
    if (!ip || ip === 'unknown') return 'Unknown';
    if (ip === '::1' || ip === '127.0.0.1') return 'localhost';
    if (ip.includes('.')) {
        const parts = ip.split('.');
        parts[parts.length - 1] = 'xxx';
        return parts.join('.');
    }
    const parts = ip.split(':').filter(Boolean);
    return parts.slice(0, 3).join(':') + ':xxxx';
}

function addThreat(type, ip, status) {
    threatLog.unshift({
        id: ++threatId,
        type,
        ip: maskIp(ip),
        status,
        timestamp: Date.now(),
    });
    if (threatLog.length > MAX_THREAT_LOG) threatLog.length = MAX_THREAT_LOG;
}

function hitRateLimit(scope, ip, limit, windowMs) {
    const key = `${scope}:${ip}`;
    const now = Date.now();
    const bucket = rateBuckets.get(key);
    if (!bucket || now - bucket.windowStart > windowMs) {
        rateBuckets.set(key, { count: 1, windowStart: now });
        return false;
    }
    bucket.count += 1;
    return bucket.count > limit;
}

// Periodic cleanup so maps never grow unbounded on long-running servers.
setInterval(() => {
    const now = Date.now();
    for (const [key, seen] of recentClients) {
        if (now - seen > ACTIVE_CLIENT_WINDOW_MS) recentClients.delete(key);
    }
    for (const [key, bucket] of rateBuckets) {
        if (now - bucket.windowStart > 10 * 60 * 1000) rateBuckets.delete(key);
    }
}, 30 * 1000).unref();

// --------------------------------------------------------------------------
// Middleware: traffic accounting
// --------------------------------------------------------------------------
function trafficMiddleware(req, res, next) {
    const ip = getClientIp(req);
    const clientKey = getClientKey(req, ip);
    recentClients.set(clientKey, Date.now());
    appCounters.requests += 1;
    appCounters.bytesIn += Number(req.headers['content-length'] || 0) + 400; // ~headers

    res.on('finish', () => {
        appCounters.bytesOut += Number(res.getHeader('content-length') || 0) + 250;
    });
    next();
}

// --------------------------------------------------------------------------
// Middleware: lightweight firewall (real blocked requests feed the Firewall Logs)
// --------------------------------------------------------------------------
const THREAT_RULES = [
    { type: 'SQL Injection', pattern: /(\bunion\b[\s\S]*\bselect\b|\bselect\b[\s\S]+\bfrom\b|\bdrop\s+table\b|\binsert\s+into\b|(['"])\s*or\s+\d+\s*=\s*\d+|--\s*$|;\s*shutdown)/i },
    { type: 'XSS Attempt', pattern: /(<\s*script|javascript:|onerror\s*=|onload\s*=|<\s*iframe|document\.cookie)/i },
    { type: 'Path Traversal', pattern: /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\/|\/etc\/passwd|win\.ini)/i },
    { type: 'Config Probe', pattern: /(\/\.env|\/\.git|\/wp-admin|\/wp-login|\/phpmyadmin|\/xmlrpc\.php|\/config\.php|\/\.aws)/i },
    { type: 'Command Injection', pattern: /(;\s*(cat|ls|wget|curl|bash|sh)\s|\$\(|`[^`]*`|\|\s*(nc|bash|sh)\b)/i },
];

const SCANNER_AGENTS = /(sqlmap|nikto|nmap|masscan|acunetix|nessus|dirbuster|gobuster|wpscan|zgrab)/i;

function firewallMiddleware(req, res, next) {
    const ip = getClientIp(req);
    let target = req.originalUrl || req.url || '';
    try {
        target = decodeURIComponent(target);
    } catch {
        // keep raw url
    }

    // 1. Known malicious scanners
    if (SCANNER_AGENTS.test(req.headers['user-agent'] || '')) {
        addThreat('Port Scan', ip, 'BLOCKED');
        return res.status(403).json({ success: false, message: 'Request blocked by firewall.' });
    }

    // 2. Signature-based payload detection (URL + query only; contact messages are not blocked)
    for (const rule of THREAT_RULES) {
        if (rule.pattern.test(target)) {
            addThreat(rule.type, ip, 'BLOCKED');
            return res.status(403).json({ success: false, message: 'Request blocked by firewall.' });
        }
    }

    // 3. Flood protection (DDoS) - higher threshold on telemetry polling so shared Wi-Fi teams aren't throttled
    const isTelemetryRoute = /\/(metrics|heartbeat)\/?$/.test(req.path || '');
    const floodLimit = isTelemetryRoute ? 2400 : 300;
    const floodScope = isTelemetryRoute ? 'telemetry' : 'global';
    if (hitRateLimit(floodScope, ip, floodLimit, 60 * 1000)) {
        addThreat('DDoS Attack', ip, 'MITIGATED');
        return res.status(429).json({ success: false, message: 'Too many requests.' });
    }

    // 4. Brute force / spam protection on the contact form
    if (req.method === 'POST' && /\/contact\/?$/.test(req.path || '') && hitRateLimit('contact', ip, 5, 60 * 1000)) {
        addThreat('Brute Force', ip, 'MITIGATED');
        return res.status(429).json({ success: false, message: 'Too many submissions. Please wait a minute.' });
    }

    next();
}

// --------------------------------------------------------------------------
// System readers (OS + Linux cgroup v1/v2 container awareness)
// --------------------------------------------------------------------------
function getEffectiveCores() {
    const hostCores = os.cpus().length || 1;

    // cgroup v2: /sys/fs/cgroup/cpu.max -> "<quota> <period>" or "max 100000"
    const cg2 = readFileSafe('/sys/fs/cgroup/cpu.max');
    if (cg2) {
        const [quotaStr, periodStr] = cg2.trim().split(/\s+/);
        if (quotaStr && quotaStr !== 'max') {
            const quota = Number(quotaStr);
            const period = Number(periodStr) || 100000;
            if (Number.isFinite(quota) && quota > 0 && period > 0) {
                return Math.max(0.25, Math.min(hostCores, quota / period));
            }
        }
    }

    // cgroup v1: cpu.cfs_quota_us / cpu.cfs_period_us
    const q1 = readFileSafe('/sys/fs/cgroup/cpu/cpu.cfs_quota_us');
    const p1 = readFileSafe('/sys/fs/cgroup/cpu/cpu.cfs_period_us');
    if (q1 && p1) {
        const quota = Number(q1.trim());
        const period = Number(p1.trim()) || 100000;
        if (Number.isFinite(quota) && quota > 0 && period > 0) {
            return Math.max(0.25, Math.min(hostCores, quota / period));
        }
    }

    return hostCores;
}

function readCgroupCpuUsec() {
    // cgroup v2: usage_usec line in /sys/fs/cgroup/cpu.stat
    const stat2 = readFileSafe('/sys/fs/cgroup/cpu.stat');
    if (stat2) {
        const match = stat2.match(/^usage_usec\s+(\d+)/m);
        if (match) return Number(match[1]);
    }
    // cgroup v1: nanoseconds in /sys/fs/cgroup/cpuacct/cpuacct.usage
    const stat1 = readFileSafe('/sys/fs/cgroup/cpuacct/cpuacct.usage');
    if (stat1) {
        const ns = Number(stat1.trim());
        if (Number.isFinite(ns) && ns > 0) return ns / 1000;
    }
    return null;
}

function cpuSnapshot() {
    let idle = 0;
    let total = 0;
    for (const cpu of os.cpus()) {
        for (const value of Object.values(cpu.times)) total += value;
        idle += cpu.times.idle;
    }
    const proc = process.cpuUsage();
    return {
        idle,
        total,
        procUsec: proc.user + proc.system,
        cgroupUsec: readCgroupCpuUsec(),
        hrTimeNs: process.hrtime.bigint(),
        time: Date.now(),
    };
}

let lastCpu = cpuSnapshot();

async function getCpuUsage(effectiveCores) {
    let prev = lastCpu;
    const ageMs = Date.now() - prev.time;

    // On cold start or stale sample, take a fresh 120ms measurement window.
    if (ageMs < 100 || ageMs > 30000) {
        prev = cpuSnapshot();
        await new Promise((r) => setTimeout(r, 120));
    }

    const current = cpuSnapshot();
    lastCpu = current;

    // 1. OS-wide tick ratio (/proc/stat or Windows/macOS kernel ticks)
    const totalDiff = current.total - prev.total;
    const idleDiff = current.idle - prev.idle;
    const osPct = totalDiff > 0 ? ((totalDiff - idleDiff) / totalDiff) * 100 : 0;

    // 2. Microsecond-accurate container / Node process CPU usage
    // Captures fast (<10ms) serverless bursts that coarse 10ms /proc/stat jiffies miss.
    const elapsedUsec = Number(current.hrTimeNs - prev.hrTimeNs) / 1000;
    let finePct = 0;
    if (elapsedUsec > 0) {
        const capacityUsec = elapsedUsec * effectiveCores;
        if (current.cgroupUsec !== null && prev.cgroupUsec !== null && current.cgroupUsec >= prev.cgroupUsec) {
            finePct = ((current.cgroupUsec - prev.cgroupUsec) / capacityUsec) * 100;
        } else {
            const procDiff = Math.max(0, current.procUsec - prev.procUsec);
            finePct = (procDiff / capacityUsec) * 100;
        }
    }

    const combined = Math.max(osPct, finePct);
    return Math.max(0, Math.min(100, combined));
}

function getMemory() {
    let total = os.totalmem();
    let free = os.freemem();

    // On bare-metal Linux, MemAvailable is more accurate than MemFree (which excludes reclaimable page cache).
    const meminfo = readFileSafe('/proc/meminfo');
    if (meminfo) {
        const availMatch = meminfo.match(/^MemAvailable:\s+(\d+)\s+kB/m);
        if (availMatch) {
            const availBytes = Number(availMatch[1]) * 1024;
            if (Number.isFinite(availBytes) && availBytes > 0 && availBytes <= total) {
                free = availBytes;
            }
        }
    }
    let used = Math.max(0, total - free);

    // Respect container limits (Docker / Vercel) when cgroup v2 / v1 data is available.
    const cgMax = readFileSafe('/sys/fs/cgroup/memory.max') || readFileSafe('/sys/fs/cgroup/memory/memory.limit_in_bytes');
    const cgCur = readFileSafe('/sys/fs/cgroup/memory.current') || readFileSafe('/sys/fs/cgroup/memory/memory.usage_in_bytes');
    const limit = cgMax ? Number(cgMax.trim()) : NaN;
    const current = cgCur ? Number(cgCur.trim()) : NaN;
    if (Number.isFinite(limit) && Number.isFinite(current) && limit > 0 && limit < total) {
        total = limit;
        used = current;
        free = Math.max(0, total - used);
    }

    return {
        total,
        used,
        free,
        usedPercent: total > 0 ? (used / total) * 100 : 0,
    };
}

function readProcNetDev() {
    const content = readFileSafe('/proc/net/dev');
    if (!content) return null;
    const totals = { rxBytes: 0, txBytes: 0, rxPackets: 0, txPackets: 0 };
    content.split('\n').slice(2).forEach((line) => {
        const [iface, data] = line.split(':');
        if (!data || iface.trim() === 'lo') return;
        const f = data.trim().split(/\s+/).map(Number);
        totals.rxBytes += f[0] || 0;
        totals.rxPackets += f[1] || 0;
        totals.txBytes += f[8] || 0;
        totals.txPackets += f[9] || 0;
    });
    return totals;
}

function captureNetSnapshot() {
    const sys = readProcNetDev();
    if (sys) return { ...sys, time: Date.now(), source: 'system' };
    return {
        rxBytes: appCounters.bytesIn,
        txBytes: appCounters.bytesOut,
        rxPackets: appCounters.requests,
        txPackets: appCounters.requests,
        time: Date.now(),
        source: 'application',
    };
}

let lastNet = captureNetSnapshot();

function getNetwork() {
    const snapshot = captureNetSnapshot();
    const { source } = snapshot;

    let rates = { downloadBps: 0, uploadBps: 0, packetsPerSec: 0 };
    if (lastNet && lastNet.source === source) {
        const dt = (snapshot.time - lastNet.time) / 1000;
        if (dt > 0.05) {
            rates = {
                downloadBps: Math.max(0, (snapshot.rxBytes - lastNet.rxBytes) / dt),
                uploadBps: Math.max(0, (snapshot.txBytes - lastNet.txBytes) / dt),
                packetsPerSec: Math.max(0, (snapshot.rxPackets + snapshot.txPackets - lastNet.rxPackets - lastNet.txPackets) / dt),
            };
        }
    }
    lastNet = snapshot;

    return {
        source,
        ...rates,
        totalBytes: snapshot.rxBytes + snapshot.txBytes,
    };
}

function getTemperature() {
    for (let i = 0; i < 10; i++) {
        const raw = readFileSafe(`/sys/class/thermal/thermal_zone${i}/temp`);
        if (raw) {
            const value = Number(raw.trim()) / 1000;
            if (Number.isFinite(value) && value > 0) return Math.round(value);
        }
    }
    return null;
}

function getFanSpeed() {
    for (let i = 0; i < 10; i++) {
        const raw = readFileSafe(`/sys/class/hwmon/hwmon${i}/fan1_input`);
        if (raw) {
            const value = Number(raw.trim());
            if (Number.isFinite(value) && value > 0) return value;
        }
    }
    return null;
}

// --------------------------------------------------------------------------
// Route handlers: POST /api/heartbeat & GET /api/metrics
// --------------------------------------------------------------------------
function heartbeatHandler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(204).end();
}

async function metricsHandler(req, res) {
    try {
        const effectiveCores = getEffectiveCores();
        const cpuUsage = await getCpuUsage(effectiveCores);
        const loadAvg = os.loadavg()[0];
        // Combine 1m load average (normalized by container CPU quota) with real-time CPU usage
        // so cold-started serverless containers and Windows hosts report accurate live load.
        const loadFromAvg = loadAvg > 0 ? Math.min(100, (loadAvg / effectiveCores) * 100) : 0;
        const loadPercent = Math.max(loadFromAvg, cpuUsage);

        const now = Date.now();
        let activeClients = 0;
        for (const seen of recentClients.values()) {
            if (now - seen <= ACTIVE_CLIENT_WINDOW_MS) activeClients += 1;
        }

        res.setHeader('Cache-Control', 'no-store');
        res.json({
            timestamp: now,
            host: {
                platform: os.platform(),
                arch: os.arch(),
                cores: os.cpus().length || 1,
                effectiveCores: Number(effectiveCores.toFixed(2)),
                uptime: os.uptime(),
                processUptime: process.uptime(),
            },
            cpu: {
                usage: Number(cpuUsage.toFixed(2)),
                load: Number(loadPercent.toFixed(2)),
                temperature: getTemperature(),
                fanRpm: getFanSpeed(),
            },
            memory: getMemory(),
            network: getNetwork(),
            activeNodes: activeClients,
            totalRequests: appCounters.requests,
            threats: threatLog.slice(0, 20),
        });
    } catch (error) {
        console.error('[Callisto Metrics] Failed to collect metrics:', error);
        res.status(500).json({ success: false, message: 'Failed to collect metrics.' });
    }
}

module.exports = {
    trafficMiddleware,
    firewallMiddleware,
    heartbeatHandler,
    metricsHandler,
};

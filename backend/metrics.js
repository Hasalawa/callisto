/**
 * Callisto Platform - Real-time host server telemetry + lightweight firewall.
 *
 * Uses only Node.js built-ins (os, fs) so it works locally (Windows/macOS/Linux),
 * in Docker, and on Vercel's Linux runtime. Linux-only sources (/proc, /sys) are
 * read when available; otherwise application-level counters are used.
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

const recentClients = new Map(); // ip -> last seen timestamp
const ACTIVE_CLIENT_WINDOW_MS = 5 * 60 * 1000;

const threatLog = []; // newest first
const MAX_THREAT_LOG = 50;
let threatId = 0;

const rateBuckets = new Map(); // `${scope}:${ip}` -> { count, windowStart }

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------
function readFileSafe(path) {
    try {
        return fs.readFileSync(path, 'utf8');
    } catch {
        return null;
    }
}

function getClientIp(req) {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = forwarded
        ? String(forwarded).split(',')[0].trim()
        : (req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown');
    return String(ip).replace(/^::ffff:/, '');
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
    for (const [ip, seen] of recentClients) {
        if (now - seen > ACTIVE_CLIENT_WINDOW_MS) recentClients.delete(ip);
    }
    for (const [key, bucket] of rateBuckets) {
        if (now - bucket.windowStart > 10 * 60 * 1000) rateBuckets.delete(key);
    }
}, 60 * 1000).unref();

// --------------------------------------------------------------------------
// Middleware: traffic accounting
// --------------------------------------------------------------------------
function trafficMiddleware(req, res, next) {
    const ip = getClientIp(req);
    recentClients.set(ip, Date.now());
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

    // 3. Flood protection (DDoS)
    if (hitRateLimit('global', ip, 300, 60 * 1000)) {
        addThreat('DDoS Attack', ip, 'MITIGATED');
        return res.status(429).json({ success: false, message: 'Too many requests.' });
    }

    // 4. Brute force / spam protection on the contact form
    if (req.method === 'POST' && req.path === '/api/contact' && hitRateLimit('contact', ip, 5, 60 * 1000)) {
        addThreat('Brute Force', ip, 'MITIGATED');
        return res.status(429).json({ success: false, message: 'Too many submissions. Please wait a minute.' });
    }

    next();
}

// --------------------------------------------------------------------------
// System readers
// --------------------------------------------------------------------------
function cpuSnapshot() {
    let idle = 0;
    let total = 0;
    for (const cpu of os.cpus()) {
        for (const value of Object.values(cpu.times)) total += value;
        idle += cpu.times.idle;
    }
    return { idle, total, time: Date.now() };
}

let lastCpu = cpuSnapshot();

async function getCpuUsage() {
    let prev = lastCpu;
    // If the last sample is too fresh/old (e.g. cold serverless start), take a short sample.
    if (Date.now() - prev.time < 150 || Date.now() - prev.time > 30000) {
        prev = cpuSnapshot();
        await new Promise((r) => setTimeout(r, 150));
    }
    const current = cpuSnapshot();
    lastCpu = current;
    const totalDiff = current.total - prev.total;
    const idleDiff = current.idle - prev.idle;
    if (totalDiff <= 0) return 0;
    return Math.max(0, Math.min(100, ((totalDiff - idleDiff) / totalDiff) * 100));
}

function getMemory() {
    let total = os.totalmem();
    let used = total - os.freemem();

    // Respect container limits (Docker / Vercel) when cgroup v2 / v1 data is available.
    const cgMax = readFileSafe('/sys/fs/cgroup/memory.max') || readFileSafe('/sys/fs/cgroup/memory/memory.limit_in_bytes');
    const cgCur = readFileSafe('/sys/fs/cgroup/memory.current') || readFileSafe('/sys/fs/cgroup/memory/memory.usage_in_bytes');
    const limit = cgMax ? Number(cgMax.trim()) : NaN;
    const current = cgCur ? Number(cgCur.trim()) : NaN;
    if (Number.isFinite(limit) && Number.isFinite(current) && limit > 0 && limit < total) {
        total = limit;
        used = current;
    }

    const free = Math.max(0, total - used);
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

let lastNet = null;

function getNetwork() {
    const sys = readProcNetDev();
    const source = sys ? 'system' : 'application';
    const snapshot = sys
        ? { ...sys, time: Date.now() }
        : {
              rxBytes: appCounters.bytesIn,
              txBytes: appCounters.bytesOut,
              rxPackets: appCounters.requests,
              txPackets: appCounters.requests,
              time: Date.now(),
          };

    let rates = { downloadBps: 0, uploadBps: 0, packetsPerSec: 0 };
    if (lastNet && lastNet.source === source) {
        const dt = (snapshot.time - lastNet.time) / 1000;
        if (dt > 0) {
            rates = {
                downloadBps: Math.max(0, (snapshot.rxBytes - lastNet.rxBytes) / dt),
                uploadBps: Math.max(0, (snapshot.txBytes - lastNet.txBytes) / dt),
                packetsPerSec: Math.max(0, (snapshot.rxPackets + snapshot.txPackets - lastNet.rxPackets - lastNet.txPackets) / dt),
            };
        }
    }
    lastNet = { ...snapshot, source };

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
// Route handler: GET /api/metrics
// --------------------------------------------------------------------------
async function metricsHandler(req, res) {
    try {
        const cpuUsage = await getCpuUsage();
        const cores = os.cpus().length || 1;
        const loadAvg = os.loadavg()[0];
        // os.loadavg() is always 0 on Windows - fall back to instantaneous CPU usage.
        const loadPercent = loadAvg > 0 ? Math.min(100, (loadAvg / cores) * 100) : cpuUsage;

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
                cores,
                uptime: os.uptime(),
                processUptime: process.uptime(),
            },
            cpu: {
                usage: Number(cpuUsage.toFixed(1)),
                load: Number(loadPercent.toFixed(1)),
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
    metricsHandler,
};

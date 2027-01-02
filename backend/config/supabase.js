const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { Client } = require('pg');

const PLACEHOLDER_VALUES = new Set([
    'your_supabase_project_url',
    'your_supabase_service_role_key',
    'your_supabase_postgres_connection_string',
]);

let cachedSupabaseClient = null;
let cachedSupabaseUrl = null;
let cachedServiceRoleKey = null;
let tableInitialized = false;
let initAttempted = false;
let initInFlight = null;
let inquiriesTableInitialized = false;
let inquiriesInitAttempted = false;
let inquiriesInitInFlight = null;

function isConfigured(value) {
    if (!value || typeof value !== 'string') return false;
    const trimmed = value.trim();
    return Boolean(trimmed) && !PLACEHOLDER_VALUES.has(trimmed);
}

function isValidHttpUrl(value) {
    if (!isConfigured(value)) return false;
    try {
        const parsed = new URL(value.trim());
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

function isValidPostgresUrl(value) {
    if (!isConfigured(value)) return false;
    const trimmed = value.trim();
    return trimmed.startsWith('postgres://') || trimmed.startsWith('postgresql://');
}

function isSupabaseConfigured() {
    return (
        isValidHttpUrl(process.env.SUPABASE_URL) &&
        isConfigured(process.env.SUPABASE_SERVICE_ROLE_KEY)
    );
}

function getSupabaseClient() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!isValidHttpUrl(supabaseUrl) || !isConfigured(serviceRoleKey)) {
        return null;
    }

    const trimmedUrl = supabaseUrl.trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    const trimmedKey = serviceRoleKey.trim();

    if (
        cachedSupabaseClient &&
        cachedSupabaseUrl === trimmedUrl &&
        cachedServiceRoleKey === trimmedKey
    ) {
        return cachedSupabaseClient;
    }

    cachedSupabaseClient = createClient(trimmedUrl, trimmedKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
        },
    });
    cachedSupabaseUrl = trimmedUrl;
    cachedServiceRoleKey = trimmedKey;

    return cachedSupabaseClient;
}

async function ensureNewsletterTable({ force = false } = {}) {
    if (tableInitialized || (initAttempted && !force)) {
        return { initialized: tableInitialized, cached: true };
    }

    if (initInFlight) {
        return initInFlight;
    }

    initInFlight = (async () => {
        const databaseUrl = process.env.DATABASE_URL;

        if (!isValidPostgresUrl(databaseUrl)) {
            console.warn(
                '[Callisto Supabase] ⚠️ DATABASE_URL is missing or uses a placeholder in .env. Skipping automatic creation of "newsletter_subscribers" table.'
            );
            return { initialized: false, reason: 'NOT_CONFIGURED' };
        }

        const trimmedUrl = databaseUrl.trim();
        const isLocalDb =
            trimmedUrl.includes('localhost') || trimmedUrl.includes('127.0.0.1');

        const client = new Client({
            connectionString: trimmedUrl,
            ssl: isLocalDb ? false : { rejectUnauthorized: false },
            connectionTimeoutMillis: 10000,
        });

        try {
            await client.connect();
            await client.query(`
                CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
                    email TEXT UNIQUE NOT NULL,
                    created_at TIMESTAMPTZ DEFAULT NOW()
                );
                GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE newsletter_subscribers TO service_role;
                ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
            `);
            tableInitialized = true;
            console.log(
                '[Callisto Supabase] ✅ Table "newsletter_subscribers" is ready.'
            );
            return { initialized: true };
        } catch (err) {
            console.error(
                '[Callisto Supabase] ❌ Failed to initialize "newsletter_subscribers" table:',
                err.message
            );
            return { initialized: false, reason: 'DB_ERROR', error: err.message };
        } finally {
            try {
                await client.end();
            } catch {
                // Ignore cleanup errors on failed connections
            }
        }
    })();

    try {
        return await initInFlight;
    } finally {
        initAttempted = true;
        initInFlight = null;
    }
}

async function ensureInquiriesTable({ force = false } = {}) {
    if (inquiriesTableInitialized || (inquiriesInitAttempted && !force)) {
        return { initialized: inquiriesTableInitialized, cached: true };
    }

    if (inquiriesInitInFlight) {
        return inquiriesInitInFlight;
    }

    inquiriesInitInFlight = (async () => {
        const databaseUrl = process.env.DATABASE_URL;

        if (!isValidPostgresUrl(databaseUrl)) {
            console.warn(
                '[Callisto Supabase] ⚠️ DATABASE_URL is missing or uses a placeholder in .env. Skipping automatic creation of "project_inquiries" table.'
            );
            return { initialized: false, reason: 'NOT_CONFIGURED' };
        }

        const trimmedUrl = databaseUrl.trim();
        const isLocalDb =
            trimmedUrl.includes('localhost') || trimmedUrl.includes('127.0.0.1');

        const client = new Client({
            connectionString: trimmedUrl,
            ssl: isLocalDb ? false : { rejectUnauthorized: false },
            connectionTimeoutMillis: 10000,
        });

        try {
            const sqlPath = path.resolve(__dirname, '../sql/create_inquiries_table.sql');
            const migrationSql = fs.readFileSync(sqlPath, 'utf8');

            await client.connect();
            await client.query(migrationSql);
            inquiriesTableInitialized = true;
            console.log(
                '[Callisto Supabase] ✅ Table "project_inquiries" is ready.'
            );
            return { initialized: true };
        } catch (err) {
            console.error(
                '[Callisto Supabase] ❌ Failed to initialize "project_inquiries" table:',
                err.message
            );
            return { initialized: false, reason: 'DB_ERROR', error: err.message };
        } finally {
            try {
                await client.end();
            } catch {
                // Ignore cleanup errors on failed connections
            }
        }
    })();

    try {
        return await inquiriesInitInFlight;
    } finally {
        inquiriesInitAttempted = true;
        inquiriesInitInFlight = null;
    }
}

function logSupabaseStartupWarnings() {
    if (!isValidHttpUrl(process.env.SUPABASE_URL)) {
        console.warn(
            '[Callisto Supabase] ⚠️ SUPABASE_URL is missing or uses a placeholder in .env.'
        );
    }
    if (!isConfigured(process.env.SUPABASE_SERVICE_ROLE_KEY)) {
        console.warn(
            '[Callisto Supabase] ⚠️ SUPABASE_SERVICE_ROLE_KEY is missing or uses a placeholder in .env.'
        );
    }
}

module.exports = {
    getSupabaseClient,
    ensureNewsletterTable,
    ensureInquiriesTable,
    isSupabaseConfigured,
    logSupabaseStartupWarnings,
};

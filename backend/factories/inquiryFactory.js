const { validateEmailAddress } = require('../validators/emailValidator');

const ALLOWED_SOURCES = new Set([
    'home_contact',
    'service_detail',
    'project_detail',
]);

function normalizeOptionalString(value, maxLength = 500) {
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    return trimmed.slice(0, maxLength);
}

function normalizeSource(rawSource) {
    if (typeof rawSource !== 'string') return 'home_contact';
    const normalized = rawSource.trim().toLowerCase();
    return ALLOWED_SOURCES.has(normalized) ? normalized : 'home_contact';
}

function normalizeMetadata(rawMetadata, extras = {}) {
    const merged = {};

    if (rawMetadata && typeof rawMetadata === 'object' && !Array.isArray(rawMetadata)) {
        for (const [key, val] of Object.entries(rawMetadata)) {
            if (val !== undefined && val !== null && val !== '') {
                merged[key] = val;
            }
        }
    }

    for (const [key, val] of Object.entries(extras)) {
        if (val !== undefined && val !== null && val !== '') {
            merged[key] = val;
        }
    }

    return Object.keys(merged).length > 0 ? merged : null;
}

/**
 * Factory / DTO builder that validates and normalizes incoming inquiry payloads
 * from Home Contact, ServiceDetail ("Deploy Now"), and ProjectDetail ("Initiate Similar Build")
 * into one consistent Supabase persistence record.
 */
class InquiryFactory {
    static createFromRequest(payload = {}) {
        const name = normalizeOptionalString(payload.name, 200);
        if (!name) {
            return {
                valid: false,
                statusCode: 400,
                message: 'Please enter your name.',
            };
        }

        const emailCheck = validateEmailAddress(payload.email);
        if (!emailCheck.valid) {
            return {
                valid: false,
                statusCode: 400,
                message: emailCheck.message,
            };
        }

        const message = normalizeOptionalString(payload.message, 5000);
        if (!message) {
            return {
                valid: false,
                statusCode: 400,
                message: 'Please enter your project details or message.',
            };
        }

        const source = normalizeSource(payload.source);
        // Company is explicitly optional -> stored as null when omitted or empty
        const company = normalizeOptionalString(payload.company, 200);
        const serviceOrProject =
            normalizeOptionalString(payload.service_or_project, 250) ||
            normalizeOptionalString(payload.service, 250) ||
            normalizeOptionalString(payload.projectTitle, 250);

        const metadata = normalizeMetadata(payload.metadata, {
            serviceId: normalizeOptionalString(payload.serviceId, 120),
            projectId: normalizeOptionalString(payload.projectId, 120),
            referencedProject: normalizeOptionalString(payload.projectTitle, 200),
        });

        const dto = {
            source,
            name,
            email: emailCheck.email,
            company,
            service_or_project: serviceOrProject,
            message,
            email_status: 'pending',
            metadata,
        };

        return { valid: true, dto };
    }
}

module.exports = {
    InquiryFactory,
    ALLOWED_SOURCES,
};

const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Common domain typos mapped to their likely intended email provider domain.
 * Legitimate business, country-code, and custom domains are never restricted.
 */
const DOMAIN_TYPO_SUGGESTIONS = {
    // Gmail typos
    'gmal.com': 'gmail.com',
    'gmial.com': 'gmail.com',
    'gmaill.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gnail.com': 'gmail.com',
    'gmali.com': 'gmail.com',
    'gmil.com': 'gmail.com',
    'gimail.com': 'gmail.com',
    'gmai.com': 'gmail.com',
    'gmaul.com': 'gmail.com',
    'gmail.con': 'gmail.com',
    'gmail.co': 'gmail.com',
    'gmail.cm': 'gmail.com',
    'gmail.om': 'gmail.com',
    'gmail.comm': 'gmail.com',
    'gmail.cim': 'gmail.com',
    'gmail.xom': 'gmail.com',
    'gmail.vom': 'gmail.com',

    // Yahoo typos
    'yaho.com': 'yahoo.com',
    'yahooo.com': 'yahoo.com',
    'yhoo.com': 'yahoo.com',
    'yaoo.com': 'yahoo.com',
    'yahho.com': 'yahoo.com',
    'yaho.con': 'yahoo.com',
    'yahoo.con': 'yahoo.com',
    'yahoo.co': 'yahoo.com',
    'yahoo.cm': 'yahoo.com',
    'yahoo.comm': 'yahoo.com',

    // Hotmail typos
    'hotmial.com': 'hotmail.com',
    'hotmal.com': 'hotmail.com',
    'hotamil.com': 'hotmail.com',
    'hotmai.com': 'hotmail.com',
    'hotmaill.com': 'hotmail.com',
    'hitmail.com': 'hotmail.com',
    'hotmail.con': 'hotmail.com',
    'hotmail.co': 'hotmail.com',
    'hotmail.cm': 'hotmail.com',
    'hotmail.comm': 'hotmail.com',

    // Outlook typos
    'outlok.com': 'outlook.com',
    'outllok.com': 'outlook.com',
    'outloo.com': 'outlook.com',
    'outlookk.com': 'outlook.com',
    'outook.com': 'outlook.com',
    'oulook.com': 'outlook.com',
    'outlook.con': 'outlook.com',
    'outlook.co': 'outlook.com',
    'outlook.cm': 'outlook.com',
    'outlook.comm': 'outlook.com',

    // iCloud typos
    'iclod.com': 'icloud.com',
    'icoud.com': 'icloud.com',
    'icluod.com': 'icloud.com',
    'icloud.con': 'icloud.com',
    'icloud.co': 'icloud.com',
    'icloud.cm': 'icloud.com',

    // ProtonMail typos
    'protonmal.com': 'protonmail.com',
    'protonmial.com': 'protonmail.com',
    'protonmail.con': 'protonmail.com',

    // Live typos
    'live.con': 'live.com',
    'live.cm': 'live.com',
};

/**
 * Validates and normalizes an email address with strict RFC-aligned structural
 * rules and common provider typo detection.
 *
 * @param {unknown} rawEmail
 * @returns {{ valid: true, email: string } | { valid: false, message: string }}
 */
function validateEmailAddress(rawEmail) {
    if (typeof rawEmail !== 'string' || !rawEmail.trim()) {
        return { valid: false, message: 'Please enter your email address.' };
    }

    const email = rawEmail.trim().toLowerCase();

    if (email.length > 254 || /\s/.test(email) || !STRICT_EMAIL_REGEX.test(email)) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    const parts = email.split('@');
    if (parts.length !== 2) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    const [localPart, domain] = parts;

    if (
        !localPart ||
        localPart.length > 64 ||
        localPart.startsWith('.') ||
        localPart.endsWith('.') ||
        localPart.includes('..')
    ) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    if (
        !domain ||
        domain.startsWith('.') ||
        domain.endsWith('.') ||
        domain.includes('..')
    ) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    const domainLabels = domain.split('.');
    if (
        domainLabels.length < 2 ||
        domainLabels.some(
            (label) =>
                !label ||
                label.length > 63 ||
                label.startsWith('-') ||
                label.endsWith('-')
        )
    ) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    const tld = domainLabels[domainLabels.length - 1];
    if (!/^[a-z]{2,}$/.test(tld)) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }

    const suggestedDomain = DOMAIN_TYPO_SUGGESTIONS[domain];
    if (suggestedDomain) {
        return {
            valid: false,
            message: `Please check your email domain. Did you mean @${suggestedDomain}?`,
        };
    }

    return { valid: true, email };
}

module.exports = {
    STRICT_EMAIL_REGEX,
    DOMAIN_TYPO_SUGGESTIONS,
    validateEmailAddress,
};

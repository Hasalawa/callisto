const { getSupabaseClient } = require('../config/supabase');

const NEWSLETTER_TABLE = 'newsletter_subscribers';

class DuplicateSubscriberError extends Error {
    constructor(message = 'This email is already subscribed.') {
        super(message);
        this.name = 'DuplicateSubscriberError';
        this.statusCode = 409;
    }
}

class ServiceUnavailableError extends Error {
    constructor(message = 'Newsletter service is not configured. Please try again later.') {
        super(message);
        this.name = 'ServiceUnavailableError';
        this.statusCode = 500;
    }
}

function isUniqueConstraintViolation(error) {
    if (!error) return false;
    const message = String(error.message || '').toLowerCase();
    return (
        error.code === '23505' ||
        message.includes('23505') ||
        message.includes('duplicate key')
    );
}

/**
 * Repository encapsulating persistence for newsletter subscribers in Supabase.
 */
async function createSubscriber(email) {
    const supabase = getSupabaseClient();
    if (!supabase) {
        throw new ServiceUnavailableError();
    }

    const { error } = await supabase
        .from(NEWSLETTER_TABLE)
        .insert([{ email }]);

    if (error) {
        if (isUniqueConstraintViolation(error)) {
            throw new DuplicateSubscriberError();
        }
        throw error;
    }
}

module.exports = {
    createSubscriber,
    DuplicateSubscriberError,
    ServiceUnavailableError,
};

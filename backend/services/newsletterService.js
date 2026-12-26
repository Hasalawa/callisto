const { ensureNewsletterTable } = require('../config/supabase');
const { validateEmailAddress } = require('../validators/emailValidator');
const {
    createSubscriber,
    DuplicateSubscriberError,
    ServiceUnavailableError,
} = require('../repositories/newsletterRepository');

/**
 * Coordinates validation, table initialization check, and subscriber persistence.
 * Acts as the backend source of truth before touching Supabase.
 *
 * @param {unknown} rawEmail
 * @returns {Promise<{ statusCode: number, success: boolean, message: string }>}
 */
async function subscribeToNewsletter(rawEmail) {
    const validation = validateEmailAddress(rawEmail);
    if (!validation.valid) {
        return {
            statusCode: 400,
            success: false,
            message: validation.message,
        };
    }

    try {
        await ensureNewsletterTable();
        await createSubscriber(validation.email);

        return {
            statusCode: 201,
            success: true,
            message: 'Successfully subscribed to the newsletter!',
        };
    } catch (error) {
        if (error instanceof DuplicateSubscriberError) {
            return {
                statusCode: 409,
                success: false,
                message: error.message,
            };
        }

        if (error instanceof ServiceUnavailableError) {
            console.warn('[Callisto Newsletter] ⚠️ Subscription attempted while Supabase credentials are not configured.');
            return {
                statusCode: 500,
                success: false,
                message: error.message,
            };
        }

        console.error('[Callisto Newsletter] ❌ Failed to save subscriber:', error);
        return {
            statusCode: 500,
            success: false,
            message: 'Unable to complete subscription. Please try again later.',
        };
    }
}

module.exports = {
    subscribeToNewsletter,
};

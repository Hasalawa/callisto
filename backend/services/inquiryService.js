const { ensureInquiriesTable } = require('../config/supabase');
const { InquiryFactory } = require('../factories/inquiryFactory');
const {
    InquiryRepository,
    InquiryDatabaseUnavailableError,
} = require('../repositories/inquiryRepository');
const { sendContactInquiry } = require('./contactService');

/**
 * Service Layer / Facade Pattern:
 * Coordinates inquiry validation (InquiryFactory), Supabase persistence (InquiryRepository),
 * email + Discord notification delivery (contactService), and delivery status tracking.
 */
class InquiryService {
    static async submitInquiry(rawPayload) {
        // 1. Validate & normalize payload into a consistent DTO
        const built = InquiryFactory.createFromRequest(rawPayload);
        if (!built.valid) {
            return {
                statusCode: built.statusCode,
                body: {
                    success: false,
                    message: built.message,
                },
            };
        }

        const { dto } = built;

        // 2. Persist inquiry to Supabase before dispatching notifications
        let savedRecord = null;
        let persistenceWarning = null;

        try {
            await ensureInquiriesTable();
            savedRecord = await InquiryRepository.create(dto);
            console.log(
                `[Callisto Inquiries] ✅ Saved inquiry ${savedRecord.id} (source: ${dto.source}) to Supabase.`
            );
        } catch (dbError) {
            if (dbError instanceof InquiryDatabaseUnavailableError) {
                console.warn('[Callisto Inquiries] ⚠️ Supabase not configured; proceeding with email notification only.');
            } else {
                console.error(
                    '[Callisto Inquiries] ❌ Failed to save inquiry to Supabase:',
                    dbError.message || dbError
                );
            }
            persistenceWarning = 'DB_PERSISTENCE_FAILED';
        }

        // 3. Trigger existing email + Discord notification workflow
        try {
            const mailResult = await sendContactInquiry({
                name: dto.name,
                company: dto.company,
                email: dto.email,
                service: dto.service_or_project,
                message: dto.message,
            });

            // 4. Mark persisted row as 'sent'
            if (savedRecord?.id) {
                try {
                    await InquiryRepository.updateEmailStatus(savedRecord.id, 'sent');
                } catch (statusErr) {
                    console.error(
                        `[Callisto Inquiries] ⚠️ Failed to update email_status="sent" for ${savedRecord.id}:`,
                        statusErr.message || statusErr
                    );
                }
            }

            return {
                statusCode: 200,
                body: {
                    success: true,
                    message: mailResult.message || 'Inquiry transmitted successfully!',
                    inquiryId: savedRecord?.id || null,
                    saved: Boolean(savedRecord?.id),
                    emailStatus: 'sent',
                    recipients: mailResult.recipients,
                    discordNotified: mailResult.discordNotified,
                    ...(persistenceWarning ? { persistenceWarning } : {}),
                },
            };
        } catch (mailError) {
            console.error(
                '[Callisto Inquiries] ❌ Failed to transmit inquiry email:',
                mailError.message || mailError
            );

            // 4b. Mark persisted row as 'failed' if it was saved
            if (savedRecord?.id) {
                try {
                    await InquiryRepository.updateEmailStatus(savedRecord.id, 'failed');
                } catch (statusErr) {
                    console.error(
                        `[Callisto Inquiries] ⚠️ Failed to update email_status="failed" for ${savedRecord.id}:`,
                        statusErr.message || statusErr
                    );
                }
            }

            return {
                statusCode: 500,
                body: {
                    success: false,
                    message: savedRecord?.id
                        ? 'Your inquiry was recorded, but email delivery failed. Please try again shortly.'
                        : 'Failed to send your inquiry. Please try again later.',
                    inquiryId: savedRecord?.id || null,
                    saved: Boolean(savedRecord?.id),
                    emailStatus: 'failed',
                },
            };
        }
    }
}

module.exports = {
    InquiryService,
};

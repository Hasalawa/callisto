const { getSupabaseClient } = require('../config/supabase');

const INQUIRIES_TABLE = 'project_inquiries';

class InquiryDatabaseUnavailableError extends Error {
    constructor(message = 'Supabase client is not configured for inquiry persistence.') {
        super(message);
        this.name = 'InquiryDatabaseUnavailableError';
    }
}

/**
 * Repository Pattern: encapsulates all Supabase PostgreSQL operations
 * for the `project_inquiries` table.
 */
class InquiryRepository {
    static async create(inquiryDto) {
        const supabase = getSupabaseClient();
        if (!supabase) {
            throw new InquiryDatabaseUnavailableError();
        }

        const { data, error } = await supabase
            .from(INQUIRIES_TABLE)
            .insert([inquiryDto])
            .select('id, source, email_status, created_at')
            .single();

        if (error) {
            throw error;
        }

        return data;
    }

    static async updateEmailStatus(id, emailStatus, extraMetadata = null) {
        if (!id) return null;

        const supabase = getSupabaseClient();
        if (!supabase) {
            return null;
        }

        const updatePayload = { email_status: emailStatus };

        if (extraMetadata && typeof extraMetadata === 'object') {
            updatePayload.metadata = extraMetadata;
        }

        const { data, error } = await supabase
            .from(INQUIRIES_TABLE)
            .update(updatePayload)
            .eq('id', id)
            .select('id, email_status')
            .single();

        if (error) {
            throw error;
        }

        return data;
    }
}

module.exports = {
    InquiryRepository,
    InquiryDatabaseUnavailableError,
    INQUIRIES_TABLE,
};

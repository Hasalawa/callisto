-- ============================================================================
-- Callisto Portfolio - Project Inquiries Table Migration (Supabase PostgreSQL)
-- Stores inquiries from Home Contact, ServiceDetail ("Deploy Now"),
-- and ProjectDetail ("Initiate Similar Build") forms.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.project_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source TEXT NOT NULL CHECK (source IN ('home_contact', 'service_detail', 'project_detail')),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    service_or_project TEXT,
    message TEXT NOT NULL,
    email_status TEXT NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'sent', 'failed')),
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helpful indexes for filtering and admin review
CREATE INDEX IF NOT EXISTS idx_project_inquiries_created_at
    ON public.project_inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_project_inquiries_source
    ON public.project_inquiries (source);

CREATE INDEX IF NOT EXISTS idx_project_inquiries_email
    ON public.project_inquiries (email);

-- Enable Row Level Security (prevent unauthorized public reads/writes)
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;

-- Restrict public roles and grant controlled access to backend service_role
REVOKE ALL ON TABLE public.project_inquiries FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.project_inquiries TO service_role;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'project_inquiries'
          AND policyname = 'service_role_full_access_project_inquiries'
    ) THEN
        CREATE POLICY service_role_full_access_project_inquiries
            ON public.project_inquiries
            FOR ALL
            TO service_role
            USING (true)
            WITH CHECK (true);
    END IF;
END
$$;

-- Reload Supabase PostgREST schema cache so the table is immediately available via REST API
NOTIFY pgrst, 'reload schema';

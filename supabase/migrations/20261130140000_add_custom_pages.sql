ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS custom_pages jsonb NOT NULL DEFAULT '[]'::jsonb;

COMMENT ON COLUMN public.site_settings.custom_pages IS 'Admin-managed public portfolio pages and their sections';

GRANT SELECT (custom_pages)
  ON public.site_settings TO anon, authenticated;

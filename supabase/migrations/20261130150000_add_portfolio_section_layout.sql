ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS portfolio_sections jsonb NOT NULL DEFAULT '[{"id":"hero","visible":true,"order":0},{"id":"about","visible":true,"order":1},{"id":"skills","visible":true,"order":2},{"id":"education","visible":true,"order":3},{"id":"work","visible":true,"order":4},{"id":"contact","visible":true,"order":5}]'::jsonb;

COMMENT ON COLUMN public.site_settings.portfolio_sections IS 'Visibility and display order for built-in portfolio sections';

GRANT SELECT (portfolio_sections)
  ON public.site_settings TO anon, authenticated;

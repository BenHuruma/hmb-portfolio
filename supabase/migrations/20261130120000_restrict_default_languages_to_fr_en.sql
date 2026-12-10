-- Restrict the visitor language preference to the two maintained languages.
-- Existing unsupported preferences fall back to French; no portfolio content is deleted.
UPDATE public.site_settings
SET default_language = 'fr'
WHERE default_language NOT IN ('fr', 'en');

ALTER TABLE public.site_settings
  DROP CONSTRAINT IF EXISTS site_settings_default_language_check;

ALTER TABLE public.site_settings
  ALTER COLUMN default_language SET DEFAULT 'fr';

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_default_language_check
  CHECK (default_language IN ('fr', 'en'));

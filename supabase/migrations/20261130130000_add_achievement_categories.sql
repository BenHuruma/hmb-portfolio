-- Add configurable categories and tag existing achievements as Blockchain without losing project data.
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS achievement_categories jsonb NOT NULL DEFAULT '[{"id":"blockchain","label":"Blockchain"},{"id":"digital-solutions","label":"Solutions numériques"},{"id":"environment","label":"Environnement"}]'::jsonb;

UPDATE public.site_settings
SET achievements = COALESCE((
  SELECT jsonb_agg(
    CASE
      WHEN jsonb_typeof(item) = 'object' AND NOT (item ? 'category')
        THEN item || jsonb_build_object('category', 'blockchain')
      ELSE item
    END
    ORDER BY ordinal
  )
  FROM jsonb_array_elements(COALESCE(achievements, '[]'::jsonb)) WITH ORDINALITY AS entries(item, ordinal)
), '[]'::jsonb)
WHERE id = 1;

GRANT SELECT (achievement_categories)
  ON public.site_settings TO anon, authenticated;

# Supabase migrations

Apply these migrations only after the React build and the functional checks on `Portfolio_améliorations` have passed.

## Required order

Run every migration from `supabase/migrations/` in filename order from the oldest migration to the newest migration. Do not rerun migrations that have already been recorded or applied successfully.

The migrations added for this branch are:

1. `20261130120000_restrict_default_languages_to_fr_en.sql`
2. `20261130130000_add_achievement_categories.sql`
3. `20261130140000_add_custom_pages.sql`
4. `20261130150000_add_portfolio_section_layout.sql`

## Before applying

1. Open the correct Supabase project and confirm the project reference.
2. Back up or create a database snapshot before changing the production schema.
3. Check that the previous migrations have already been applied.
4. Keep the public Supabase URL and anon/publishable key in GitHub Secrets and `VITE_*` variables only.
5. Never place the service-role key or database password in the repository or frontend variables.

## Apply with Supabase CLI

```powershell
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

If CLI migrations are unavailable, open SQL Editor in the Supabase dashboard and execute each new file from `1` to `4`, in that exact order, once only.

## After applying

Confirm with SQL that the public role can read the new columns:

```sql
SELECT
  id,
  achievement_categories,
  custom_pages,
  portfolio_sections
FROM public.site_settings
WHERE id = 1;
```

Then test:

- public category labels and realization filtering;
- published custom pages and unpublished drafts;
- visibility and order of built-in portfolio sections;
- administrator login and sudo password confirmation;
- Turnstile CAPTCHA configuration and a real contact submission.

Do not add migration files to a release if they were not applied successfully in every target environment.

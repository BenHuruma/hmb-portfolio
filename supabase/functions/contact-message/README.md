# Contact message function

The public form calls this function. It verifies Cloudflare Turnstile, applies the
persistent rate limit, then sends one message through the EmailJS REST API.
EmailJS credentials stay in Supabase Edge Function secrets; none belong in
frontend `VITE_*` variables.

## Supabase secrets

Configure these under **Project Settings → Edge Functions → Secrets**:

- `EMAILJS_SERVICE_ID`
- `EMAILJS_TEMPLATE_ID`
- `EMAILJS_PUBLIC_KEY`
- `EMAILJS_PRIVATE_KEY` (optional; recommended when enabled for the account)

The existing protections also require `TURNSTILE_SECRET_KEY` and
`CONTACT_RATE_LIMIT_SALT`.

## EmailJS template

Use these template variables:

- `to_email` — recipient address, loaded from the portfolio contact settings
- `user_name` — sender's name
- `user_email` and `reply_to` — sender's email address
- `message` — message body

Set the template's **To Email** to `{{to_email}}` and **Reply To** to
`{{reply_to}}`. Include `{{user_name}}`, `{{user_email}}`, and `{{message}}` in
the subject/body as appropriate.

Deploy `contact-message` after configuring the secrets. Test with Turnstile
enabled and verify delivery to the portfolio contact address.

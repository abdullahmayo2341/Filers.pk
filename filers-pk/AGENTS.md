<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Filers.pk site
- All page graphics are crops from the original PDF, stored as CDN pointers in src/assets/pdf and resolved via src/lib/pdf-assets.ts; never substitute stock images or icon libraries (fidelity requirement).
- Hero and stats backgrounds are inpainted crops with baked text removed; text is rendered as real HTML on top.
- The original PDF is served from public/ for the Download PDF link; keep its bytes unchanged.
- Contact form saves via createServerFn (src/lib/contact.functions.ts) using the server-only admin client; Edge Functions are not used on this stack. contact_messages has RLS on, no policies and no anon/authenticated grants, so only server code can write or read it.
- Anti-abuse: honeypot field, 3s minimum fill time, zod length caps (shared schema in src/lib/contact-schema.ts), and a DB trigger capping 5 messages per hashed IP per hour.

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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Lovable Cloud is connected at the owner’s request; keep archive reads mocked and forms preview-only until explicitly asked to wire them, so enabling infrastructure does not change visitor behavior. No sign-in UI is requested.
- All data reads go through src/lib/api.ts; components never import src/data/mock.ts directly, so the mock can be swapped for /api calls.
- Images render via ImagePlaceholder/SpecImage with specs in src/data/images.ts; map an id to a URL there to show a real image.
- One shared <audio> element lives in AudioProvider in __root.tsx so playback survives navigation.
- Unknown show facts are null in mock data and render as "[TBD]" via src/lib/show-format.ts; never invent them.
- /shows filters live in the URL (?q=&collection=&year=&guest=&sort=); filtering/sorting logic lives in api.ts getShows.
- Pippin Place list filters live in the URL; getColumns/getColumn in api.ts are the only column data entry points, so the future Worker can replace mock reads.
- Column query options live outside route files; loaders ensure the same queries the pages consume, preserving SSR and navigation caching.
- ReadingPreferences wraps the root in React state, keeping three reading-size steps across navigation without durable browser storage or cross-request server state.
- Print styles are scoped to Pippin Place articles, hiding site chrome and controls without altering other pages.
- Contact validation and show query options live in src/lib/contact.ts; reuse the schema in the future Worker handler so client and server rules agree.
- ContactForm remains a non-persistent preview without network writes until /api/contact is wired; its confirmation discloses that nothing was sent.
- Contact topic preselection uses the /contact search parameter and resets the form on topic navigation, so advertising links work from any page.

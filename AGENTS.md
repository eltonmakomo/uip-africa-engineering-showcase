<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Project case-study sections (challenge, contribution, solution, outcomes) are derived at render time from each project's published `details` via `src/lib/project-story.ts` — keeps content sourced from the live site without hand-splitting 26 records.
- Disciplines (technical fields) and services (lifecycle phases) are kept separate; disciplines cross-link to services by slug and to projects by sector match.
- Use shared colour tokens with burgundy and gold as the dominant brand pair; keep teal and green subordinate and use neutral surfaces for breathing room.
- Keep the shared Services grid single-faced with equal-height light cards, burgundy headings, small teal icons, gold accents and visible high-contrast descriptions and links; the homepage uses a compact grid and the services index a spacious two-column grid.
- Use Titillium Web for headings and Source Sans 3 for body and metadata, with shared readable size tokens and high-contrast text; no monospace font is loaded.
- Render page headings as static text without typing timers or cursors so visitors receive the full heading immediately.
- Keep the Northgate aerial image in its project showcase; use the supplied tall estate photo in the Why panel without labelling it as Northgate, to avoid repeated or misidentified imagery.
- Scope Why card hover effects to fine-pointer devices, use the charcoal token for hovered surfaces, preserve visible content and disable movement for reduced motion; use translate separately from Reveal transforms so the effects do not conflict.
- Service pages render from the `services` array in `src/lib/site-data.ts` (offers with text, item lists or at-a-glance summaries, delivery, strengths, audience, related project slugs); header dropdown, footer and grids all read that array so order is set in one place. A `flagship` service lists its offers in the menu as hash links that open the matching accordion item.
- `/disciplines` permanently redirects to `/services`; `PageShell` takes `showCta={false}` when a page ends with its own call to action.
- Project service tags, sectors and provinces are derived in `src/lib/project-tags.ts` (sector label + each service's related-project list + a slug→place map) — keeps the 26 live-site records untouched; the Projects page filters live in URL search params.
- Headline figures come only from `impactNumbers` in `Sections.tsx`; do not add other counters (client instruction).

- Keep the burgundy header and off-white Services dropdown distinct from the teal asset-class submenu with its gold divider; show desktop asset classes alongside services and bound the mobile nested list to avoid a tall menu.
- The header shows the full menu only at the top of the page on wide screens; once scrolled the band, logo and Contact button disappear and only the hamburger button stays top-right at every width, the band returning while the panel is open (client request), driven by the `scrolled` state in `SiteHeader.tsx`.
- Native `<select>` fields use the `select-arrow` utility (own chevron, fixed inset) — the browser arrow cannot be padded away from the edge.
- Card grids draw dividers with item borders (`border-l border-t` on the grid, `border-b border-r` on items), never a `gap-px` grid on a `bg-border` fill and never on the `shell` element — the fill shows as a bluish block in empty cells and side padding.

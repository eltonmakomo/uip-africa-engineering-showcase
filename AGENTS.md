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
- Use the shared ink tokens for complementary black surfaces and overlays; primary and gold tokens retain the dominant brand colours so the palette stays coordinated.
- Keep the shared Services grid single-faced with equal-height cards and visible descriptions and links; homepage and services index must share this readable presentation.
- Use Titillium Web for headings and Source Sans 3 for body and metadata, with shared readable size tokens and high-contrast text; no monospace font is loaded.
- Render page headings as static text without typing timers or cursors so visitors receive the full heading immediately.
- Keep the homepage's Northgate aerial image in the project showcase only; use a text-led Why statistic and a different civil infrastructure image to prevent repetition.
- Service pages render from the `services` array in `src/lib/site-data.ts` (offers with text, item lists or at-a-glance summaries, delivery, strengths, audience, related project slugs); header dropdown, footer and grids all read that array so order is set in one place. A `flagship` service lists its offers in the menu as hash links that open the matching accordion item.
- `/disciplines` permanently redirects to `/services`; `PageShell` takes `showCta={false}` when a page ends with its own call to action.
- Project service tags, sectors and provinces are derived in `src/lib/project-tags.ts` (sector label + each service's related-project list + a slug→place map) — keeps the 26 live-site records untouched; the Projects page filters live in URL search params.
- Headline figures come only from `impactNumbers` in `Sections.tsx`; do not add other counters (client instruction).

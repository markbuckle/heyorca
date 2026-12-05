# Design reference: HeyOrca concept redesign

Exported from the design canvas on 2026-12-04. These files are the visual source of truth for the build. They are **reference only**: never ship or import them.

| File | What it is |
|---|---|
| `Main.dc.html` | Dashboard → Calendar page. Contains BOTH themes (light + dark) and the orca theme toggle. |
| `Dark.dc.html` | Thin wrapper that renders `Main` with `startTheme="dark"`. Nothing extra to extract. |
| `Landing.dc.html` | Marketing landing page: header, hero (with product preview + client-feedback card), footer. Also both themes. |
| `canvas.json` | Canvas layout metadata (frame sizes). Ignore except for intended viewport: 1440px wide. |

## How to read the `.dc.html` format

- Markup lives inside `<x-dc>…</x-dc>`. `<helmet>` holds the page's `<style>` and font links.
- `{{ path }}` is a template hole filled from the object returned by `renderVals()` in the `<script type="text/x-dc">` block at the bottom.
- `<sc-for list="{{items}}" as="item">` = map over an array. `<sc-if value="{{cond}}">` = conditional.
- `onClick="{{handler}}"` = event handler returned from `renderVals()`.
- `class Component extends DCLogic` holds state (`this.state.theme`, `this.state.view`) and ALL mock data (posts, holidays, nav items, footer links, week preview).
- Theming: `renderVals()` builds a token object `T.light` / `T.dark` and writes it to CSS custom properties on the root (`--bg`, `--sf`, `--pk`…). The root also gets class `lt` or `dk`, and `<helmet>` CSS under `.lt …` / `.dk …` adds the theme-specific gradients, glow borders and shadows.

## Token names used in the wireframes

`bg` page · `sf` surface · `sf2` sunken surface · `bd` border · `tx` text · `mu` muted text · `chrome` top bar/sidebar/footer · `pk` brand pink · `pkb` primary button fill (gradient in light) · `onpk`/`onpkb` text on pink · `pks`/`pkt` pink soft bg / pink text · `today` today cell · status pairs `scb/sct` scheduled, `awb/awt` awaiting approval, `apb/apt` approved, `rvb/rvt` needs revision, `drb/drt` draft.

## Design decisions to preserve

- Light: `#FAFAF9` page, `#0B0D10` ink, `#D61F69` brand pink (white text OK, 4.9:1). Primary buttons use a bright gradient `#FF7AB8 → #F24D9C` with **ink text** (white fails contrast on bright pink).
- Dark: `#0B0D10` page, `#1C1C1B` surfaces, `#FF5CA8` pink with ink text.
- Glow recipe: 1px transparent border + layered `padding-box` fill + `border-box` linear-gradient (light: ink→pink; dark: white→pink), plus soft shadows. Page background = radial gradients (light: pink top-right & bottom-left, lavender top-left). Top bar, sidebar and footer are SOLID so the glow stays in the background only.
- Theme toggle shows two orcas: pink-and-white = light, black-and-white = dark (instead of sun/moon).
- Post status is never colour-only: every chip has an icon + text label in its accessible name.
- Fonts: Bricolage Grotesque (display/headings), Inter (body).
- Footer must keep: "Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca."

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

EE Guide is a static guide and formula collection for electrical engineering: Hugo with the Hextra theme (a Hugo module, see `go.mod`). Site content is German; folder names, data keys and code are English.

## Commands

Hugo runs only in Docker; do not expect a `hugo` binary on the host. See [README.md](README.md) for the dev server and the production build.

There are no tests or linters. A build is the check: templates call `errorf` for missing pages, circuits, symbols, formula variables, units and duplicate formula ids. To check a change without writing into the repository:

```sh
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD:/src" -v /path/to/out:/out -w /src \
  hugomods/hugo:latest hugo -d /out --cacheDir /src/.hugo_cache
```

A running `hugo server` needs a restart after new directories are added under `static/`, `data/` or `content/`.

## Architecture

### Theory sections and knowledge levels

`content/electronics-theory`, `digital-technology` and `network-technology` are reader sections. Pages live in `level-N/` folders; the folder's `_index.md` sets `level: N` through `cascade`, so pages set no `level` themselves. The level drives the badge, the colors (`.level-N` in `custom.css`, defined for 1–3), the card headings (`categories` shortcode) and the sidebar groups.

A page is `NN_name.md` with `weight: NN` (this is what orders it) and `slug: name` (keeps the number out of the URL).

Links between pages use a shortcode named like the section, with the file name minus number prefix: `{{< electronics-theory "ohms-law" >}}`. Formula data uses the same as `related: electronics-theory/ohms-law`. Both resolve through `layouts/_partials/theory-page.html`, so renumbering or moving a page between levels breaks no link.

Adding a reader section takes: content folder, menu entry in `hugo.toml`, tile in `content/_index.md`, a shortcode file like `layouts/shortcodes/electronics-theory.html`, and the section list in both `layouts/single.html` (sidebar) and `layouts/_partials/custom/head-end.html` (reader layout, text selection).

### Formula collection

`data/formulas/<topic>/*.yml` plus `data/units.yml` are the single source; the format is documented at the top of `layouts/shortcodes/formulas.html`. Each formula is rendered twice:

- the table row at build time (`transform.ToMath`)
- the popup in the browser (`assets/js/popup.js` with KaTeX), from a JSON blob the shortcode embeds

Variables are written `«key»`. The popup wraps each in `\htmlData{var=key}{…}` so that its unit appears on hover.

### Drawings

- `assets/circuits/*.svg` are inlined by the `circuit` shortcode. Classes `voltage` and `current` color the arrows. Wires are hidden behind resistors with a `<mask>` whose id must be unique across the page (`wires-<name>`).
- `assets/symbols/*.svg` are used by the component tiles (`data/components.yml`) and by the animated background (`assets/js/background.js`).

### Theme overrides

`layouts/single.html` and `layouts/_partials/sidebar.html` are modified copies of Hextra files. Compare them with the theme when updating Hextra, and keep `third-party-licenses/` current. The theme source is under `.hugo_cache/modules/`.

All custom styles are in `assets/css/custom.css`; rules further down override earlier ones.

## Hugo pitfalls

- `{{ with partial … }}` is parsed as a partial decorator. Assign the result to a variable first, then `with` it.
- `merge` treats keys case-insensitively, but `U` and `u` are different variables: use `index`.
- `GroupByParam` returns nothing for the integer param `level`.

## Content rules

- One formula per entry in the formula collection; never combine two.
- Sum signs carry their limits above and below. A `\sum` formula has an `expanded` field with the sum written out.
- Schematics: voltages blue, currents red.
- Theory pages are beginner friendly and explain causally (why, not just what): everyday problem, picture, observations, formula, "Jetzt du" tasks with solutions in `details` blocks.
- Show a short derivation for formulas, visible in the text, as an equation chain (`P = I \cdot I \cdot R = I^2 \cdot R`).
- Write text that stands on its own: no references to earlier versions of the site, to unpublished material or to planned work.

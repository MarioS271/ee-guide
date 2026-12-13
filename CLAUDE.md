# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

EE Guide is a static guide and formula collection for electrical engineering: Hugo with the Hextra theme (a Hugo module, see `go.mod`). Site content is German; folder names, data keys and code are English.

## Commands

Hugo runs only in Docker; do not expect a `hugo` binary on the host. See [README.md](README.md) for the dev server and the production build.

There are no tests or linters. A build is the check: templates call `errorf` for missing pages, diagrams, symbols, formula variables, units and duplicate formula ids. To check a change without writing into the repository:

```sh
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD:/src" -v /path/to/out:/out -w /src \
  hugomods/hugo:latest hugo -d /out --cacheDir /src/.hugo_cache
```

A running `hugo server` needs a restart after new directories are added under `static/`, `data/` or `content/`.

## Architecture

### Theory sections and categories

`content/electronics-theory`, `measurement-technology`, `digital-technology` and `network-technology` are reader sections. Each sub-folder is a category, named `NN_name` (`_index.md` with `title`, `weight: NN` and `slug: name`; the `permalinks` in `hugo.toml` keep the number out of the URL); pages without a category, such as the section's intro, lie directly in the section. The position of a category within its section picks its colour (`layouts/_partials/category.html`, `.cat-1` to `.cat-8` in `custom.css`).

A page is `NN_name.md` with `weight: NN` (this is what orders it) and `slug: name` (keeps the number out of the URL). `requires` lists the pages (`section/name`) a reader should know first; it is shown in the right column, so keep it to direct prerequisites.

Links between pages use a shortcode named like the section, with the file name minus number prefix: `{{< electronics-theory "ohms-law" >}}`. Formula data uses the same as `related: electronics-theory/ohms-law`. Both resolve through `layouts/_partials/theory-page.html`, so renumbering or moving a page between categories breaks no link.

Adding a reader section takes: content folder, its two `permalinks` entries and menu entry in `hugo.toml`, tile in `content/_index.md`, a shortcode file like `layouts/shortcodes/electronics-theory.html`, and the section list in both `layouts/single.html` (sidebar, right column) and `layouts/_partials/custom/head-end.html` (reader layout, text selection) and `layouts/_partials/custom/content-begin.html` (prerequisites).

### Formula collection

`data/formulas/<topic>/*.yml` plus `data/units.yml` are the single source; the format is documented at the top of `layouts/shortcodes/formulas.html`. Each formula is rendered twice:

- the table row at build time (`transform.ToMath`)
- the popup in the browser (`assets/js/popup.js` with KaTeX), from a JSON blob the shortcode embeds

Variables are written `«key»`. The popup wraps each in `\htmlData{var=key}{…}` so that its unit appears on hover.

### Drawings

- `assets/diagrams/<section>/<category>/*.svg` (schematics, timing and network drawings; the folders mirror `content/` without the number prefixes, drawings of pages without a category lie in the section folder) are inlined by the `diagram` shortcode: `{{< diagram "electronics-theory/converters/buck" >}}`. A second argument sets the maximum width (default 26rem) where a drawing would come out too small: `{{< diagram "electronics-theory/transistors/bjt-layers" "36rem" >}}`. Leave generous space between parts and labels; wide drawings set `class="wide"` on the `<svg>`. Classes `voltage` and `current` color the arrows; their heads are filled triangles with `class="head"`. A supply connection is an open arrow pointing up at the end of its wire, with the voltage or its symbol above it where the text refers to it. The wire down to a ground symbol is at least 22 units long, and ground symbols in one drawing sit at the same height where possible. Wires are hidden behind resistors with a `<mask>` whose id must be unique across the page (`wires-<name>`).
- `assets/symbols/*.svg` are used by the component tiles (`data/components.yml`) and by the animated background (`assets/js/background.js`).

### Theme overrides

`layouts/single.html` and `layouts/_partials/sidebar.html` are modified copies of Hextra files. Compare them with the theme when updating Hextra, and keep `third-party-licenses/` current. The theme source is under `.hugo_cache/modules/`.

All custom styles are in `assets/css/custom.css`; rules further down override earlier ones.

## Hugo pitfalls

- `{{ with partial … }}` is parsed as a partial decorator. Assign the result to a variable first, then `with` it.
- `merge` treats keys case-insensitively, but `U` and `u` are different variables: use `index`.
- `GroupByParam` returns nothing for integer params.

## Writing theory pages

The reference is `content/electronics-theory/amplification/01_operational-amplifier.md`. The test: someone who has only the guide, no lesson and no book, understands the topic from the page.

- Start with a concrete everyday or workbench problem, with numbers.
- Say what the thing is before calculating with it: name the parts and terminals, and what goes in and out.
- State the behaviour in plain words first, then the formula. Spell out what follows from it ("is + higher than -, the output goes up").
- State the one idea that makes it work explicitly (an op-amp keeps both inputs equal). Never leave it implied.
- Say why the next step is needed ("alone it is unusable, because ..."), so that each section answers a question raised by the one before.
- Walk through the mechanism as a numbered list with concrete values, and give a comparison from daily life.
- Put the rules used for calculating into a `callout`, with the conditions under which they hold; refer to them in the derivation.
- Use plain German terms ("Verstärkungsfaktor", not "Differenzverstärkung"). Introduce every technical term and symbol at first use.
- Derivations are short steps, each with a sentence saying what happens. Say what a sign or a limit means in practice.
- In `Lösung` blocks, never write a calculation or result as inline math: always use a `$$` block.
- Write fractions in exponents with `\frac` (`e^{-\frac{t}{\tau}}`), in pages and formula data.

## Content rules

- One formula per entry in the formula collection; never combine two.
- Sum signs carry their limits above and below. A `\sum` formula has an `expanded` field with the sum written out.
- Schematics: voltages blue, currents red.
- Theory pages are beginner friendly and explain causally (why, not just what): everyday problem, picture, observations, formula, "Jetzt du" tasks with solutions in `details` blocks.
- Show a short derivation for formulas, visible in the text, as an equation chain (`P = I \cdot I \cdot R = I^2 \cdot R`).
- Write text that stands on its own: no references to earlier versions of the site, to unpublished material or to planned work.

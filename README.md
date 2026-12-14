# Cells

A **strongly** opinionated modular utility-first CSS library.

## Why

**Cells** looks like just any another utility-first CSS library like bootstrap, tailwind and unocss, but it has a slightly different scope. The library is designed to work as a configurable primer for themable components library and frontend skeletons.

Since it does not try to cover the entire styling experience of a project, it does not require build-time optimizations. You can import base custom properties and classes using plain CSS imports and load opinionated rules from the provided presets.

> Please note that **Cells** does not aim to compete in the CSS frameworks market. It will evolve in the only interest of our development teams, but we are happy to share and discuss design choices with other developers.

**Cells** is distribuited as plain CSS files. You can import the whole library using the `index.css` file or single modules from the `lib` folder. Each module is configurable using CSS custom properties.

Implemented modules:

-   **Spacing** defines base spacing variables
-   **Colors** defines base theming variables such as `primary`, `secondary` and `accent` colors and base text and background colors classes
-   **Typography** defines base variables for families, weights and size scale, as well as declinated classes for composition
-   **Layout** contains classes for general grid layout, as well as utility classes for flexbox specs
-   **Paddings** contains classes to set incremental paddings, from `p-0` to `p-10` and with `px`, `py`, `pt`, `pr`, `pb`, `pl` variants
-   **Margins** contains classes to set incremental margins, from `m-0` to `m-10` and with `mx`, `my`, `mt`, `mr`, `mb`, `ml` variants
-   **Borders** contains `radius-N` classes for rounded borders
-   **Shadows** contains both classes for inset shadows, from `deep-1` to `deep-4`, and drop shadows from `elevation-0` to `elevation-10` plus `elevation-12`, `elevation-186` and `elevation-24`
-   **Outline** customizes the global page outline for keyboard navigation
-   **Scollbar** contains classes to customize scrollbars

Presets:

-   **Website** configures the grid layout for each viewport (mobile 4 columns, tablet portrait 6 columns, tablet landscape 8 columns, desktop 12 columns)

Read the documentation at [chialab.github.io/cells](https://chialab.github.io/cells/).

## Usage

[![NPM](https://img.shields.io/npm/v/@chialab/cells.svg)](https://www.npmjs.com/package/@chialab/cells)

You can install and consume **Cells** with [`npm`](https://www.npmjs.com/):

```
npm i @chialab/cells
```

```
pnpm add @chialab/cells
```

```
yarn add @chialab/cells
```

and import it in your stylesheet:

```css
@import '@chialab/cells';
```

---

## Cascade layers

The default stylesheets are not layered. To load **Cells** in [cascade layers](https://developer.mozilla.org/docs/Web/CSS/@layer), import the layered entrypoints instead:

```css
@import '@chialab/cells/lib/layers.css';
/* or, with the website preset */
@import '@chialab/cells/lib/presets/website-layers.css';
```

They declare two layers, in this order:

* `cells.base`: global rules, outline and base tokens
* `cells.utilities`: classes, their tokens and the breakpoints of the website preset

Unlayered rules override layered ones, whatever their specificity: the rules of your project override **Cells** without matching its selectors. To place **Cells** among your own layers, declare the order before the import:

```css
@layer reset, cells, components;

@import '@chialab/cells/lib/layers.css';
```

The class files import their own tokens, so most tokens are in `cells.utilities`. Override tokens outside the `cells` layers.

---

## Design tokens

The tokens are also published as a [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) file, for design tools and documentation:

```js
import tokens from '@chialab/cells/tokens.json' with { type: 'json' };
```

The id of a token is the name of its custom property, with `.` for the dashes between the groups: `font-size.1` is `--font-size-1`.

The file has the values of the default theme, with `calc()` expressions resolved. It does not have the values that DTCG cannot express: `--shadow-0` (`none`), `--outline-style` and `--outline` (`auto`), and `--column` (computed from the viewport). The stylesheets and the file are written separately: change both together.

---

## Viewport width and scrollbars

Viewport units (`vw`, `vh`) include the width of the scrollbars. Below 1280px, the breakpoints measure the viewport with container query units instead: `body` is an inline-size container, and `--viewport` is `100cqi`, the width of `body` without the scrollbar. Browsers without container query units use `100vw`.

Since `body` is a container, `@container` queries without a name match it when no other container is closer.

The `--window-width` variable overrides the measured width. Set it in browsers without container query units, or when the layout should follow another width:

```js
function updateViewportSize() {
    document.documentElement.style.setProperty('--window-width', `${document.body.clientWidth}px`);
}

updateViewportSize();
window.addEventListener('resize', updateViewportSize);
```

---

## Development

The repository uses [pnpm](https://pnpm.io/) and Node.js 24.

```sh
pnpm install
pnpm docs:dev     # start the documentation site
pnpm lint         # check formatting and lint rules with Biome
pnpm format       # format the sources
pnpm docs:build   # build the documentation site into ./public
```

Add a changeset with `pnpm changeset` for every change that must be released.

---

## License

Cells is released under the [MIT](https://github.com/chialab/cells/blob/main/LICENSE) license.

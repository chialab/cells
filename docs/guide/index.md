# Get started

**Cells** is a **strongly** opinionated modular utility-first CSS library.

## Why

**Cells** looks like just any another utility-first CSS library like bootstrap, tailwind and unocss, but it has a slightly different scope. The library is designed to work as a configurable primer for themable components library and frontend skeletons.

Since it does not try to cover the entire styling experience of a project, it does not require build-time optimizations. You can import base custom properties and classes using plain CSS imports and load opinionated rules from the provided presets.

::: info
**Cells** does not aim to compete in the CSS frameworks market. It will evolve in the only interest of our development teams, but we are happy to share and discuss design choices with other developers.
:::

## Install

[![NPM](https://img.shields.io/npm/v/@chialab/cells.svg)](https://www.npmjs.com/package/@chialab/cells)

::: code-group

```sh [npm]
npm i @chialab/cells
```

```sh [pnpm]
pnpm add @chialab/cells
```

```sh [yarn]
yarn add @chialab/cells
```

:::

## Usage

Import the whole library in your stylesheet:

```css
@import '@chialab/cells';
```

or import a single module from the `lib` folder:

```css
@import '@chialab/cells/lib/colors.css';
@import '@chialab/cells/lib/classes/paddings.css';
```

The modules in the root of `lib` declare the custom properties, the modules in `lib/classes` the classes that use them. Each module is configurable by overriding its custom properties:

```css
@import '@chialab/cells';

:root {
    --color-primary: #036;
    --font-sans: 'IBM Plex Sans', sans-serif;
    --base: 0.5rem;
}
```

## Modules

| Module | Variables | Classes |
| --- | --- | --- |
| [Spacing](/guide/spacing) | `lib/spacing.css` | |
| [Colors](/guide/colors) | `lib/colors.css` | `lib/classes/colors.css` |
| [Typography](/guide/typography) | `lib/typography.css` | `lib/classes/typography.css` |
| [Layout](/guide/layout) | `lib/layout.css` | `lib/classes/layout.css` |
| [Paddings](/guide/paddings) | `lib/paddings.css` | `lib/classes/paddings.css` |
| [Margins](/guide/margins) | `lib/margins.css` | `lib/classes/margins.css` |
| [Borders](/guide/borders) | `lib/borders.css` | `lib/classes/borders.css` |
| [Shadows](/guide/shadows) | `lib/shadows.css` | `lib/classes/shadows.css` |
| [Motion](/guide/motion) | `lib/animations.css` | |
| [Outline](/guide/outline) | `lib/outline.css` | |
| [Scrollbar](/guide/scrollbar) | `lib/scrollbar.css` | `lib/classes/scrollbar.css` |
| [Clamping and objects](/guide/clamping-and-objects) | | `lib/classes/clamping.css`, `lib/classes/objects.css` |

`lib/globals.css` resets the margins and the paddings of the page and sets `box-sizing: border-box` on every element.

## Presets

The **website** preset imports the whole library and configures the grid layout for each [viewport](/guide/viewport): 4 columns on mobile, 6 on tablet portrait, 8 on tablet landscape and 12 on desktop.

```css
@import '@chialab/cells/lib/presets/website/index.css';
```

To load the library or the preset in cascade layers, see [Cascade layers](/guide/cascade-layers).

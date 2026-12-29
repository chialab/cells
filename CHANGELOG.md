# [1.4.0](https://github.com/chialab/cells/compare/v1.3.0...v1.4.0) (2022-04-19)

## 1.10.0

### Minor Changes

- 6f60b91: The default colors with a text over them reach the contrast of 4.5:1 that WCAG 1.4.3 requires, also in `tokens.json`:
  
  - `--color-accent--text` is black instead of white: 7.61:1 instead of 2.76:1. The accent color does not change.
  - `--color-success` is `#518416` instead of `#6baf1d`: 4.5:1 instead of 2.7:1 with its white text. The hue is the same.
  - `--color-info` is `#0071f3` instead of `#0077ff`: 4.51:1 instead of 4.13:1 with its white text. The hue is the same.
  
  It changes the `bg-accent`, `bg-success`, `bg-info`, `text-success` and `text-info` classes, and everything else that uses these variables. If you replace `--color-accent` with a dark color and rely on the default text, set `--color-accent--text: #ffffff` too.

## 1.9.0

### Minor Changes

- 0910daa: Add `lib/layers.css` and `lib/presets/website/layers.css`, which load the library in the `cells.base` and `cells.utilities` cascade layers. The default stylesheets are unchanged.
  
  The website preset moved to `lib/presets/website/index.css`. `lib/presets/website.css` still imports it.
- 06e1a66: Remove the `Token` DNA component and the `./docs/*` export: the documentation now previews the tokens with `@chialab/vitepress-plugin-dtcg`.
- 767a9fd: Measure the viewport without the scrollbar using container query units: below 1280px, `body` is an inline-size container and `--viewport` is `100cqi`. `--window-width` still overrides it, and `100vw` remains the fallback.

### Patch Changes

- 06e1a66: Add the missing `py-0` class.

## 1.8.0

### Minor Changes

- be23549: Export the design tokens as a DTCG 2025.10 file, `@chialab/cells/tokens.json`.

## 1.7.1

### Patch Changes

- e15fd50: Add typings.

## 1.7.0

### Minor Changes

- 28b715b: Replace `--outline` with `--outline-style`.

## 1.6.0

### Minor Changes

- 3e6bc01: Change `w-N` and `h-N` classes behavior inside grids.

### Patch Changes

- 2828be0: Set column span to end property.
- 4a83d50: Collapse grid classes into one.
- 7ac2c9d: Fix `h-N` class inside grid.

## 1.6.0-next.4

### Patch Changes

- b5fa800: Fix specificity regression.

## 1.6.0-next.3

### Patch Changes

- 2828be0: Set column span to end property.

## 1.6.0-next.2

### Patch Changes

- 4a83d50: Collapse grid classes into one.

## 1.6.0-next.1

### Patch Changes

- Fix `h-N` class inside grid.

## 1.6.0-next.0

### Minor Changes

- 3e6bc01: Change `w-N` and `h-N` classes behavior inside grids.

## 1.5.4

### Patch Changes

- 913a570: Fix clamping variable specificity.

## 1.5.3

### Patch Changes

- d044eff: Fix `clamp-1` class.

## 1.5.2

### Patch Changes

- acd7cbe: Add exports map.

## 1.5.1

### Patch Changes

- 442bd28: Introducing `--outline-width` token.

## 1.5.0

### Minor Changes

- 8c54b78: Introducing the `--window-width` for responsive layouts. This variable has not values until it is set via JavaScript.

### Patch Changes

- 455c9e8: Add `cover` and `contain` classes
- 705b75d: Rename `fill` class to `flex`
- 0a72510: Add `block` class

## 1.4.6

### Patch Changes

- Fix alignment values

## 1.4.5

### Patch Changes

- 617058d: Add align-content rule to layout

## 1.4.4

### Patch Changes

- f4e8ed6: use variable for line clamping

## 1.4.3

### Patch Changes

- b18d6fb: Added text and bg classes for overlay
- 5274475: Add align-baseline utility class

## 1.4.2

### Patch Changes

- 68b775c: Add italic and oblique classes
- becc8d8: Introducing row and column gaps utilities

# [1.3.0](https://github.com/chialab/cells/compare/v1.2.0...v1.3.0) (2022-04-18)

### Bug Fixes

- change default secondary color ([9cb1671](https://github.com/chialab/cells/commit/9cb1671c4175ec70d4b05040b5fd76728abe09b0))
- no wrap layout rule ([05a51cd](https://github.com/chialab/cells/commit/05a51cd46d2046e2c1c9ac9b82abfd8e53fbb457))
- paddings and margins win over layout ([ec0af01](https://github.com/chialab/cells/commit/ec0af0177dfe500aeff56f72bd3f061d7610208e))

### Features

- clamping module ([b5210b0](https://github.com/chialab/cells/commit/b5210b0cc02278fd3c7aae42bb9850c0be737208))
- justify layout class ([bca0deb](https://github.com/chialab/cells/commit/bca0deb3de9c861ebb4bb272e04c359996dc4c36))

# [1.2.0](https://github.com/chialab/cells/compare/v1.1.1...v1.2.0) (2022-03-01)

## [1.1.1](https://github.com/chialab/cells/compare/v1.1.0...v1.1.1) (2022-02-09)

### Bug Fixes

- base outline color ([8c0f2c1](https://github.com/chialab/cells/commit/8c0f2c1bdb64a7a699289c1d371a4db03325da4d))

# [1.1.0](https://github.com/chialab/cells/compare/v1.0.3...v1.1.0) (2022-02-08)

### Features

- spacing module ([6d16486](https://github.com/chialab/cells/commit/6d1648686e97a7c352b327ced24790d67fc7b5b8))

## [1.0.3](https://github.com/chialab/cells/compare/v1.0.2...v1.0.3) (2022-02-07)

### Bug Fixes

- use gutter for explode class ([6710e11](https://github.com/chialab/cells/commit/6710e11c04f55cf0bf87c2bdf59ee4c7a584eb08))

## [1.0.2](https://github.com/chialab/cells/compare/v1.0.1...v1.0.2) (2022-02-07)

### Bug Fixes

- body overlay ([03403c4](https://github.com/chialab/cells/commit/03403c493ad30bf7a0ee7501a3240b4d585acd63))

## [1.0.1](https://github.com/chialab/cells/compare/v1.0.0...v1.0.1) (2022-02-07)

### Bug Fixes

- overlay scrollbar for tight vw calculation ([8c22590](https://github.com/chialab/cells/commit/8c225901c78ce9a1c4beaedd6153214dc049a517))

# 1.0.0 (2022-02-07)

### Features

- add borders and animations module ([246fdb7](https://github.com/chialab/cells/commit/246fdb7efa63411b90f5e085bcc79fe416cdde7d))
- add website preset ([b44979b](https://github.com/chialab/cells/commit/b44979bdb4d70382880dc20147591f1f88bb8ab6))
- radius full ([3d04988](https://github.com/chialab/cells/commit/3d04988ba258af24fc5490e6b9cae994c83f8a69))

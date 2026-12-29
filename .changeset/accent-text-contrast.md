---
"@chialab/cells": minor
---

The default colors with a text over them reach the contrast of 4.5:1 that WCAG 1.4.3 requires, also in `tokens.json`:

- `--color-accent--text` is black instead of white: 7.61:1 instead of 2.76:1. The accent color does not change.
- `--color-success` is `#518416` instead of `#6baf1d`: 4.51:1 instead of 2.7:1 with its white text. The hue is the same.
- `--color-info` is `#0071f3` instead of `#0077ff`: 4.51:1 instead of 4.13:1 with its white text. The hue is the same.

It changes the `bg-accent`, `bg-success`, `bg-info`, `text-success` and `text-info` classes, and everything else that uses these variables. If you replace `--color-accent` with a dark color and rely on the default text, set `--color-accent--text: #ffffff` too.

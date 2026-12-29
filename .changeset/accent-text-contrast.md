---
"@chialab/cells": minor
---

`--color-accent--text` is now black (`#000000`) instead of white, also in `tokens.json`. The contrast of the text over `--color-accent` goes from 2.76:1 to 7.61:1, above the 4.5:1 that WCAG 1.4.3 requires. The accent color does not change.

It changes the text and the icons of `bg-accent`, and of everything else that uses `--color-accent--text`. If you replace `--color-accent` with a dark color and rely on the default text, set `--color-accent--text: #ffffff` too.

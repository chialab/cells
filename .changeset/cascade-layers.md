---
'@chialab/cells': minor
---

Add `lib/layers.css` and `lib/presets/website/layers.css`, which load the library in the `cells.base` and `cells.utilities` cascade layers. The default stylesheets are unchanged.

The website preset moved to `lib/presets/website/index.css`. The `@chialab/cells/lib/presets/website.css` export still points to it.

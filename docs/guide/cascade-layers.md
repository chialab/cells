# Cascade layers

The default stylesheets are not layered. To load **Cells** in [cascade layers](https://developer.mozilla.org/docs/Web/CSS/@layer), import the layered entrypoints instead:

::: code-group

```css [Library]
@import '@chialab/cells/lib/layers.css';
```

```css [Website preset]
@import '@chialab/cells/lib/presets/website/layers.css';
```

:::

They declare two layers, in this order:

| Layer | Contents |
| --- | --- |
| `cells.base` | `lib/globals.css`, `lib/outline.css` and the base tokens (`lib/spacing.css`, `lib/animations.css`) |
| `cells.utilities` | The classes, their tokens and the [breakpoints](/guide/viewport) of the website preset |

Unlayered rules override layered ones, whatever their specificity: the rules of your project override **Cells** without matching its selectors. To place **Cells** among your own layers, declare the order before the import:

```css
@layer reset, cells, components;

@import '@chialab/cells/lib/layers.css';
```

## Tokens

The class files import their own tokens, so most tokens are in `cells.utilities`. Override tokens outside the `cells` layers:

```css
@import '@chialab/cells/lib/layers.css';

:root {
    --color-primary: #036;
}
```

::: warning
The [outline](/guide/outline) is in `cells.base`. An unlayered rule such as `button { outline: none }` removes it on `:focus-visible` too: keep a visible focus style for keyboard navigation.
:::

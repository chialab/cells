# Scrollbar

`lib/scrollbar.css` defines the look of the scrollbars, applied by the `scrollbar` class of `lib/classes/scrollbar.css` in browsers that support `::-webkit-scrollbar`.

```css
@import '@chialab/cells/lib/classes/scrollbar.css';
```

```html
<div class="scroll-y scrollbar">…</div>
```

<DesignToken name="--scrollbar-width" type="border-width" />
<DesignToken name="--scrollbar-radius" type="radius" />
<DesignToken name="--scrollbar-thumb-color" type="background" />

## Tokens

<TokenTable group="scrollbar" />

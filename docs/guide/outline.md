# Outline

`lib/outline.css` customizes the outline of the page for keyboard navigation: it removes the outline on `:focus` and draws it on `:focus-visible`.

```css
@import '@chialab/cells/lib/outline.css';
```

| Variable | Default |
| --- | --- |
| `--outline-color` | `#0077ff` |
| `--outline-width` | `2px` |
| `--outline-style` | `auto` |
| `--outline` | `var(--outline-style) var(--outline-width) var(--outline-color)` |
| `--outline-offset` | `var(--base)` |

## Tokens

<TokenGrid>
    <DesignToken token="outline.color" />
    <DesignToken token="outline.width" type="border-width" />
    <DesignToken token="outline.offset" />
</TokenGrid>

<TokenTable group="outline" />

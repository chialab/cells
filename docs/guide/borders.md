# Borders

`lib/borders.css` defines the unit of the border radius.

```css
@import '@chialab/cells/lib/borders.css';
```

<DesignToken name="--radius" type="radius" />

## Tokens

<TokenTable group="radius" type="radius" />

## Classes

`lib/classes/borders.css` sets the `border-radius` with `radius-*` classes:

| Class | `border-radius` |
| --- | --- |
| `radius-0` | `0` |
| `radius-1` | `var(--radius)` |
| `radius-2` … `radius-10` | `calc(var(--radius) * N)` |
| `radius-full` | `50%` |

```html
<img class="radius-full" src="avatar.png" alt="" />
```

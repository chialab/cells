# Margins

`lib/margins.css` defines the unit of the margins, `--margin`, and `lib/classes/margins.css` the classes that set them, from `m-0` to `m-10`.

```css
@import '@chialab/cells/lib/classes/margins.css';
```

<TokenGrid>
    <DesignToken name="--margin" type="margin" />
</TokenGrid>

## Classes

| Class | Sets |
| --- | --- |
| `m-N` | `margin` |
| `mx-N` | `margin-left` and `margin-right` |
| `my-N` | `margin-top` and `margin-bottom` |
| `mt-N` | `margin-top` |
| `mr-N` | `margin-right` |
| `mb-N` | `margin-bottom` |
| `ml-N` | `margin-left` |

`N` goes from `0` to `10`: `m-1` is `var(--margin)`, the others are `calc(var(--margin) * N)`.

The `m-auto`, `mx-auto`, `mt-auto`, `mr-auto`, `mb-auto` and `ml-auto` classes set the margins to `auto`, to center an element or to push it to a side of a flex container.

```html
<main class="viewport mx-auto">…</main>
```

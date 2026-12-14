# Paddings

`lib/paddings.css` defines the unit of the paddings, `--padding`, and `lib/classes/paddings.css` the classes that set them, from `p-0` to `p-10`.

```css
@import '@chialab/cells/lib/classes/paddings.css';
```

<TokenGrid>
    <DesignToken name="--padding" type="padding" />
</TokenGrid>

## Classes

| Class | Sets |
| --- | --- |
| `p-N` | `padding` |
| `px-N` | `padding-left` and `padding-right` |
| `py-N` | `padding-top` and `padding-bottom` |
| `pt-N` | `padding-top` |
| `pr-N` | `padding-right` |
| `pb-N` | `padding-bottom` |
| `pl-N` | `padding-left` |

`N` goes from `0` to `10` (`py-*` starts from `1`): `p-1` is `var(--padding)`, the others are `calc(var(--padding) * N)`.

```html
<article class="px-4 py-2">…</article>
```

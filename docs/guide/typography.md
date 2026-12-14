# Typography

`lib/typography.css` defines the families, the weights and the scale of the font sizes.

```css
@import '@chialab/cells/lib/typography.css';
```

## Font families

<DesignToken name="--font-sans" type="family" />
<DesignToken name="--font-serif" type="family" />
<DesignToken name="--font-mono" type="family" />

## Font weights

<DesignToken name="--weight-light" type="weight" />
<DesignToken name="--weight-normal" type="weight" />
<DesignToken name="--weight-bold" type="weight" />

## Font sizes

Each size is a step of the scale, `--font-scale-*`, multiplied by `1rem`: change the scale to change the sizes.

<DesignToken name="--font-size-xsmall" type="size" />
<DesignToken name="--font-size-small" type="size" />
<DesignToken name="--font-size-1" type="size" />
<DesignToken name="--font-size-2" type="size" />
<DesignToken name="--font-size-3" type="size" />
<DesignToken name="--font-size-4" type="size" />
<DesignToken name="--font-size-5" type="size" />
<DesignToken name="--font-size-6" type="size" />
<DesignToken name="--font-size-7" type="size" />
<DesignToken name="--font-size-8" type="size" />
<DesignToken name="--font-size-9" type="size" />

## Tokens

<TokenTable group="font" />
<TokenTable group="weight" />
<TokenTable group="font-scale" />
<TokenTable group="font-size" />

## Classes

`lib/classes/typography.css`:

| Class | Sets |
| --- | --- |
| `sans`, `serif`, `mono` | `font-family` |
| `light`, `regular`, `bold` | `font-weight` |
| `italic`, `oblique` | `font-style` |
| `f-xs`, `f-s` | `font-size`: `--font-size-xsmall`, `--font-size-small` |
| `f-1` … `f-9` | `font-size`: `--font-size-1` … `--font-size-9` |
| `heading-1` … `heading-6` | `font-size`: from `--font-size-8` to `--font-size-3` |

```html
<h1 class="heading-1 serif bold">Cells</h1>
```

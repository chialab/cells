# Spacing

`lib/spacing.css` defines the base unit of the library. Paddings, margins, gaps, radii and outlines are multiples of `--base`: change it to scale them all.

```css
@import '@chialab/cells/lib/spacing.css';
```

<DesignToken name="--base" type="spacing" />
<DesignToken name="--spacing" type="spacing" />

| Variable | Default | Description |
| --- | --- | --- |
| `--base` | `0.25rem` | The base unit. |
| `--spacing` | `--base * 4` | The default space between the elements. |
| `--padding` | `--base * 2` | The unit of the [paddings](/guide/paddings). |
| `--margin` | `--base * 2` | The unit of the [margins](/guide/margins). |
| `--gap` | `--spacing` | The gap of the [layout](/guide/layout). |
| `--gutter` | `--spacing` | The side space of the viewport. |

## Tokens

<TokenTable :names="['--base', '--spacing', '--padding', '--margin', '--gap', '--gutter']" type="spacing" />

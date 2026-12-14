# Grid and flexbox

`lib/layout.css` defines the gap, the gutter and the columns of the grid, and `lib/classes/layout.css` the classes for grid and flexbox layouts.

```css
@import '@chialab/cells/lib/classes/layout.css';
```

<TokenGrid>
    <DesignToken name="--gap" type="gap" />
    <DesignToken name="--gutter" type="padding" />
    <DesignToken name="--columns" type="columns" />
</TokenGrid>

| Variable | Default | Description |
| --- | --- | --- |
| `--gap` | `var(--spacing)` | The space between rows, columns and grid cells. |
| `--gutter` | `var(--spacing)` | The side padding of the viewport. |
| `--viewport` | `1280px` | The width of the page. The [breakpoints](/guide/viewport) measure it below 1280px. |
| `--columns` | `12` | The columns of the grid. |
| `--column` | | The width of a column, computed from the others. |

## Containers

| Class | Description |
| --- | --- |
| `viewport` | As wide as `--viewport`, with a padding of `--gutter` on the sides. |
| `block` | `display: block`. |
| `row` | A flex container in a row, which wraps, with `--gap` between its items. |
| `column` | A flex container in a column, which wraps, with `--gap` between its items. |
| `grid` | A grid of `--columns` columns, with `--gap` between its cells. |

```html
<main class="viewport mx-auto">
    <div class="grid">
        <aside class="w-4">…</aside>
        <article class="w-8">…</article>
    </div>
</main>
```

## Sizes

| Class | Description |
| --- | --- |
| `w-1` … `w-14` | As wide as N columns and the gaps between them. In a `grid`, it spans N columns. |
| `w-full` | As wide as the container. In a `grid`, it spans every column. |
| `h-1` … `h-14` | As tall as N columns and the gaps between them. In a `grid`, it spans N rows. |
| `h-full` | As tall as the container. In a `grid`, it spans every row. |
| `full` | `width` and `height` at `100%`. |
| `fill`, `flex` | `flex: auto`: the item takes the free space of the flex container. |
| `explode`, `explode-x`, `explode-y` | Grows over the `--gutter` of the container, with the same padding: on every side, on the sides, at the top and at the bottom. |

On small viewports, the `w-*` classes span fewer columns: see [viewport and breakpoints](/guide/viewport).

## Gaps

| Class | Sets |
| --- | --- |
| `gap-0` | `gap: 0` |
| `gap-xs`, `gap-xsmall` | `gap` at a quarter of `--gap` |
| `gap-s`, `gap-small` | `gap` at half of `--gap` |
| `gap-1` … `gap-5` | `gap` at N times `--gap` |
| `gap-row-0`, `gap-row-xs`, `gap-row-s`, `gap-row-1` … `gap-row-5` | `row-gap` |
| `gap-column-0`, `gap-column-xs`, `gap-column-s`, `gap-column-1` … `gap-column-5` | `column-gap` |

## Alignment

| Class | Sets |
| --- | --- |
| `no-wrap` | `flex-wrap: nowrap` |
| `align-start`, `align-center`, `align-end`, `align-baseline`, `align-stretch` | `align-items` and `align-content` |
| `align-justify` | `align-items: stretch` |
| `start`, `center`, `end` | `justify-content` |
| `justify` | `justify-content: space-between` |
| `stretch` | `justify-content: stretch` |

```html
<header class="row no-wrap align-center justify">…</header>
```

## Overflow

| Class | Sets |
| --- | --- |
| `scroll` | `overflow: auto` |
| `scroll-x` | `overflow-x: auto` |
| `scroll-y` | `overflow-y: auto` |

## Tokens

<TokenTable :names="['--gap', '--gutter', '--viewport', '--columns']" />

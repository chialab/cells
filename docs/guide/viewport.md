# Viewport and breakpoints

The files of `lib/breakpoints` set `--viewport` and `--columns` for each width of the window. The **website** preset imports them all:

```css
@import '@chialab/cells/lib/presets/website/index.css';
```

| File | Window | `--columns` | `w-*` classes |
| --- | --- | --- | --- |
| `viewport-640.css` | below 640px | 4 | `w-3` and `w-4` span 2 columns, `w-5` to `w-12` span 4. |
| `viewport-640-768.css` | 640px to 767px | 6 | `w-7` to `w-12` span 6 columns. |
| `viewport-768-1024.css` | 768px to 1023px | 8 | The spans are scaled to 8 columns. |
| `viewport-1024-1280.css` | 1024px to 1280px | 12 | |
| | above 1280px | 12 | `--viewport` is `1280px`. |

<TokenGrid list>
    <DesignToken name="--viewport" type="breakpoint" />
    <DesignToken name="--columns" type="columns" />
</TokenGrid>

## Viewport width and scrollbars

Viewport units (`vw`, `vh`) include the width of the scrollbars. Below 1280px, the breakpoints measure the viewport with container query units instead: `body` is an inline-size container, and `--viewport` is `100cqi`, the width of `body` without the scrollbar. Browsers without container query units use `100vw`.

Since `body` is a container, `@container` queries without a name match it when no other container is closer.

The `--window-width` variable overrides the measured width. Set it in browsers without container query units, or when the layout should follow another width:

```js
function updateViewportSize() {
    document.documentElement.style.setProperty('--window-width', `${document.body.clientWidth}px`);
}

updateViewportSize();
window.addEventListener('resize', updateViewportSize);
```

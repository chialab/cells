# Notes

## Viewport width

- Below 1280px, the breakpoints set `--viewport` to `100cqi` on `body`, inside `@supports (width: 1cqi)`, and make `body` an inline-size container. `100vw` on `:root` stays the default.
- The value is set on `body`, not on `:root`: the root element has no container ancestor, so `cqi` there falls back to small viewport units, which include the scrollbar.
- `--viewport` is registered with `@property` as a `<length>` (`lib/layout.css`), so `100cqi` is computed once on `body` and inherited as a length. Unregistered, it would resolve on every element that uses `--column`, against the nearest container, and nested containers would get the wrong column width.
- Browsers with `cqi` but without `@property` (Firefox 110–127, Safari 16.0–16.3) resolve it per element: correct except inside nested containers. Accepted, since `@property` support cannot be tested with `@supports`.
- `--window-width` overrides the measured width in both branches.
- The `container-type` lives in the breakpoint files, not in `globals.css`, so only the website preset turns `body` into a container.

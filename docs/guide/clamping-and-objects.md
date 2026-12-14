# Clamping and objects

## Clamping

`lib/classes/clamping.css` truncates the text with an ellipsis after a number of lines.

| Class | Lines |
| --- | --- |
| `clamp-1` | 1, on a single line with `white-space: nowrap` |
| `clamp-2` … `clamp-5` | 2 … 5, with `line-clamp` |

```html
<p class="clamp-3">…</p>
```

The `--line-clamp` custom property sets any other number of lines on an element with a `clamp-*` class.

## Objects

`lib/classes/objects.css` sets how images and videos fill their box, centered.

| Class | `object-fit` |
| --- | --- |
| `cover` | `cover` |
| `contain` | `contain` |

```html
<img class="cover full" src="cover.jpg" alt="" />
```

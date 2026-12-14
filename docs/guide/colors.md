# Colors

`lib/colors.css` defines the theming colors. Each color has a `--text` variant, the color of the text over it.

```css
@import '@chialab/cells/lib/colors.css';
```

## Palette

<TokenGrid>
    <DesignToken name="--color-surface" type="background">
        <DesignToken name="--color-text" type="color" />
    </DesignToken>
    <DesignToken name="--color-primary" type="background">
        <DesignToken name="--color-primary--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-secondary" type="background">
        <DesignToken name="--color-secondary--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-accent" type="background">
        <DesignToken name="--color-accent--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-disabled" type="background">
        <DesignToken name="--color-disabled--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-success" type="background">
        <DesignToken name="--color-success--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-fail" type="background">
        <DesignToken name="--color-fail--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-warning" type="background">
        <DesignToken name="--color-warning--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-info" type="background">
        <DesignToken name="--color-info--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-neutral" type="background">
        <DesignToken name="--color-neutral--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-overlay" type="background">
        <DesignToken name="--color-overlay--text" type="color" />
    </DesignToken>
    <DesignToken name="--color-overlay-gradient" type="background" />
</TokenGrid>

## Tokens

<TokenTable group="color" />

## Contrast

<ColorMatrix
    :text="['--color-text', '--color-primary--text', '--color-accent--text']"
    :background="['--color-surface', '--color-primary', '--color-secondary', '--color-accent', '--color-success', '--color-fail', '--color-warning', '--color-info', '--color-neutral']" />

## Classes

`lib/classes/colors.css` sets the text color with `text-*` classes and the background, with its text color, with `bg-*` classes.

| Class | Sets |
| --- | --- |
| `text-primary`, `text-secondary`, `text-surface`, `text-disabled`, `text-accent`, `text-success`, `text-fail`, `text-warning`, `text-info`, `text-overlay` | `color` and `fill` |
| `bg-primary`, `bg-secondary`, `bg-surface`, `bg-disabled`, `bg-accent`, `bg-neutral`, `bg-success`, `bg-fail`, `bg-warning`, `bg-info`, `bg-overlay` | `background-color`, and `color` and `fill` with the `--text` variant |

```html
<button class="bg-accent">Send</button>
```

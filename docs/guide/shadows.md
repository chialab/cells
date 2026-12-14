# Shadows

`lib/shadows.css` defines the inner shadows, the drop shadows and the filter shadow, all with the same `--shadow-color`.

```css
@import '@chialab/cells/lib/shadows.css';
```

<DesignToken name="--shadow-color" type="background" />

## Inner shadows

<TokenGrid>
    <DesignToken name="--shadow-inner-1" type="shadow" />
    <DesignToken name="--shadow-inner-2" type="shadow" />
    <DesignToken name="--shadow-inner-3" type="shadow" />
    <DesignToken name="--shadow-inner-4" type="shadow" />
</TokenGrid>

## Drop shadows

<TokenGrid>
    <DesignToken name="--shadow-0" type="shadow" />
    <DesignToken name="--shadow-1" type="shadow" />
    <DesignToken name="--shadow-2" type="shadow" />
    <DesignToken name="--shadow-3" type="shadow" />
    <DesignToken name="--shadow-4" type="shadow" />
    <DesignToken name="--shadow-5" type="shadow" />
    <DesignToken name="--shadow-6" type="shadow" />
    <DesignToken name="--shadow-7" type="shadow" />
    <DesignToken name="--shadow-8" type="shadow" />
    <DesignToken name="--shadow-9" type="shadow" />
    <DesignToken name="--shadow-10" type="shadow" />
    <DesignToken name="--shadow-12" type="shadow" />
    <DesignToken name="--shadow-16" type="shadow" />
    <DesignToken name="--shadow-24" type="shadow" />
</TokenGrid>

`--shadow-filter` is a shadow for the `drop-shadow()` filter, which follows the shape of transparent images and SVGs:

```css
.icon {
    filter: drop-shadow(var(--shadow-filter));
}
```

## Tokens

<TokenTable group="shadow" />

## Classes

`lib/classes/shadows.css` sets the `box-shadow`:

| Class | `box-shadow` |
| --- | --- |
| `deep-1` … `deep-4` | `--shadow-inner-1` … `--shadow-inner-4` |
| `elevation-0` … `elevation-10`, `elevation-12`, `elevation-16`, `elevation-24` | `--shadow-0` … `--shadow-24` |

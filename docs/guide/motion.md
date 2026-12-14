# Motion

`lib/animations.css` defines the default easing and duration of the transitions.

```css
@import '@chialab/cells/lib/animations.css';

.drawer {
    transition: transform var(--easing-time) var(--easing);
}
```

<DesignToken name="--easing" type="easing" />
<DesignToken name="--easing-time" type="duration" />

## Tokens

<TokenTable :names="['--easing', '--easing-time']" />

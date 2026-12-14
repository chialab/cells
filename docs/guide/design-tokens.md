# Design tokens

The tokens are also published as a [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/) file, for design tools and documentation:

```js
import tokens from '@chialab/cells/tokens.json' with { type: 'json' };
```

The id of a token is the name of its custom property, with `.` for the dashes between the groups: `font-size.1` is `--font-size-1`.

The file has the values of the default theme, with `calc()` expressions resolved. It does not have the values that DTCG cannot express: `--shadow-0` (`none`), `--outline-style` and `--outline` (`auto`), and `--column` (computed from the viewport). The stylesheets and the file are written separately: change both together.

## All the tokens

<TokenTable />

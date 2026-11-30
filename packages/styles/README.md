# @mgremy/styles

Style recipes ([cva](https://cva.style)) of the `@mgremy/ng-primitives` directives, and the CSS they
need.

The CSS is compiled when the library is built: Tailwind utilities prefixed with `mg`, in the
`components` layer, without preflight. Import it once in the application styles (after
`tailwindcss`, so that the application classes win):

```css
@import 'tailwindcss';
@import '@mgremy/styles';
```

The colors are the Tailwind palette: override a `--mg-color-*` variable (e.g. `--mg-color-sky-300`)
to change it in the library only.

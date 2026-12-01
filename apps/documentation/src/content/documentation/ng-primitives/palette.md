---
name: Palette
order: 2
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/styles/src/lib'
---

# Palette

The components use the [Tailwind palette](https://tailwindcss.com/docs/colors) directly: each
variant is one color, always used with the same shades.

## Colors

<app-palette></app-palette>

## Shades

| Usage                        | Light                         | Dark                                |
| ---------------------------- | ----------------------------- | ----------------------------------- |
| Colored background           | `&lt;color&gt;-500` at 10 %   | `&lt;color&gt;-500` at 20 %         |
| Colored background, hovered  | `&lt;color&gt;-500` at 20 %   | `&lt;color&gt;-500` at 30 %         |
| Colored background, pressed  | `&lt;color&gt;-500` at 30 %   | `&lt;color&gt;-500` at 40 %         |
| Text on a colored background | `&lt;color&gt;-700`           | `&lt;color&gt;-300`                 |
| Focus border and ring        | `&lt;color&gt;-500` at 40 %   | `&lt;color&gt;-500` at 40 %         |
| Default background           | `neutral-100`                 | `neutral-800`                       |
| Default text                 | `neutral-900`                 | `neutral-100`                       |
| Muted text                   | `neutral-500`                 | `neutral-400`                       |
| Field border                 | `neutral-200`                 | `white` at 15 %                     |
| Surface (popover, dialog...) | `white`, ring `black` at 10 % | `neutral-900`, ring `white` at 10 % |

## Changing a color

The colors are theme variables prefixed with `mg`: override one to change it everywhere in the
library.

```css
:root {
  --mg-color-sky-500: oklch(0.6 0.2 260);
}
```

Every shade of a variant must be overridden to keep the light and dark styles consistent
(`--mg-color-sky-300`, `--mg-color-sky-500` and `--mg-color-sky-700` for `primary`).

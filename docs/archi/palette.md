# Palette

> **Read this when** you choose a color or a shade in a recipe, add a variant, or change the colors
> of the library.

The recipes use the Tailwind palette directly, prefixed (`mg:bg-sky-500/10`): there is no color
token. The same color and the same shades are used by every component, so that the variants look the
same everywhere. The documentation shows it on its Palette page
(`apps/documentation/src/content/documentation/ng-primitives/palette.md`): update both together.

## Variants

| Variant   | Color                                          |
| --------- | ---------------------------------------------- |
| `default` | `neutral`                                      |
| `ghost`   | `neutral` (button only, no background at rest) |
| `primary` | `sky`                                          |
| `accent`  | `emerald`                                      |
| `info`    | `blue`                                         |
| `success` | `green`                                        |
| `warning` | `yellow`                                       |
| `danger`  | `red`                                          |

## Shades of a colored variant

| Usage                                   | Light            | Dark             |
| --------------------------------------- | ---------------- | ---------------- |
| Background                              | `<color>-500/10` | `<color>-500/20` |
| Background, hovered                     | `<color>-500/20` | `<color>-500/30` |
| Background, pressed                     | `<color>-500/30` | `<color>-500/40` |
| Text                                    | `<color>-700`    | `<color>-300`    |
| Focus border                            | `<color>-500/40` | `<color>-500/40` |
| Focus ring                              | `<color>-500/20` | `<color>-500/40` |
| Filled element (switch on, checked box) | `<color>-500`    | `<color>-500`    |

## Neutral shades

| Usage                                   | Light                              | Dark                             |
| --------------------------------------- | ---------------------------------- | -------------------------------- |
| Default background (hovered, pressed)   | `neutral-100` (`200`, `300`)       | `neutral-800` (`700`, `600`)     |
| Default text                            | `neutral-900`                      | `neutral-100`                    |
| Muted text (descriptions, placeholders) | `neutral-500`                      | `neutral-400`                    |
| Field border                            | `neutral-200`                      | `white/15`, background `white/5` |
| Focus border and ring                   | `neutral-400`, `neutral-400/50`    | same                             |
| Surface (popover, menu, dialog, toast)  | `white`, `ring-1 ring-black/10`    | `neutral-900`, `ring-white/10`   |
| Overlay                                 | `black/10` with `backdrop-blur-xs` | same                             |
| Invalid field                           | `red-500`                          | `red-500`                        |

## Changing a color

The theme variables are prefixed too (`--mg-color-sky-500`): an application overrides one in `:root`
to change it everywhere in the library. It must override every shade of the variant (`300`, `500`,
`700`) to keep the light and dark styles consistent.

## Rules

- A new color or shade is added to this file (and to the documentation page) before being used in a
  recipe.
- A variant never mixes two colors.
- The text on a colored background is the `700` (light) or `300` (dark) of the same color, never
  black or white.

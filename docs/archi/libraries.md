# Libraries

> **Read this when** you add a package or an entry point, or change a `package.json`, an
> `ng-package.json` or a peer dependency.

## Packages

| Package                          | Folder                            | Nx tag    | Build                                       |
| -------------------------------- | --------------------------------- | --------- | ------------------------------------------- |
| `@mgremy/core`                   | `packages/core`                   | `core`    | `@nx/angular:package`                       |
| `@mgremy/styles`                 | `packages/styles`                 | `ui`      | `build-css` (Tailwind CLI), then ng-packagr |
| `@mgremy/ng-primitives`          | `packages/ng-primitives`          | `ui`      | `@nx/angular:package`                       |
| `@mgremy/ng-primitives-extended` | `packages/ng-primitives-extended` | `ui`      | `@nx/angular:package`                       |
| `@mgremy/plugin`                 | `packages/plugin`                 | `tooling` | `@nx/js:tsc`                                |

Every package builds into `dist/packages/<name>` and is published from there (`nx-release-publish`
target). The versions are fixed: every package always has the same version, released together (see
[ci-and-release.md](ci-and-release.md)).

## Entry points

A library is split into secondary entry points, one per component or feature, so that an application
only bundles what it imports:

```
packages/ng-primitives/
├── src/index.ts                 Primary entry point: @mgremy/ng-primitives (createMgConfig)
├── ng-package.json              Package build (dest dist/packages/ng-primitives)
├── package.json                 Name, version, peerDependencies
└── button/
    ├── ng-package.json          { "lib": { "entryFile": "src/index.ts" } }
    ├── README.md
    └── src/
        ├── index.ts             export * from './lib/mg-button/mg-button';
        └── lib/mg-button/
            ├── mg-button.ts
            └── mg-button.spec.ts
```

An entry point only uses another one through its public name (`@mgremy/ng-primitives/button`), never
through its `src/lib` files: dependency-cruiser rejects it (`no-deep-import-between-entry-points`).
Inside an entry point, files import each other with relative paths.

### Adding an entry point

1. Create the folder with `ng-package.json`, `README.md`, `src/index.ts` and `src/lib/<file>/`.
2. Add its path to `tsconfig.base.json`:
   `"@mgremy/ng-primitives/<name>": ["./packages/ng-primitives/<name>/src/index.ts"]`.
3. Export the public API from `src/index.ts` only.
4. For a component: its recipe in `@mgremy/styles` ([styles.md](styles.md)), its page and playground
   in the documentation ([documentation.md](documentation.md)).

## Dependencies

- A package declares the other `@mgremy/*` packages, Angular, ng-primitives and cva as
  `peerDependencies`, never as `dependencies`: ng-packagr refuses them, and the application must own
  a single copy.
- `@mgremy/*` peer ranges follow the fixed version (`^<current version>`); the release updates them.
- `sideEffects: false` everywhere: the packages have no import side effect.

## The styles package

`@mgremy/styles` is both a TypeScript library (the recipes) and a CSS file:

- `build-css` compiles `packages/styles/src/styles.css` with the Tailwind CLI into
  `dist/packages/styles/styles.css`, before ng-packagr;
- `ng-package.json` sets `deleteDestPath: false`, so that ng-packagr keeps that file (it refuses
  assets outside the project);
- the `exports` map adds a `style` condition to `.`: `@import '@mgremy/styles'` resolves to
  `styles.css` in a stylesheet, while `import { button } from '@mgremy/styles'` resolves to the
  JavaScript.

## Pitfalls

- An entry point missing from `tsconfig.base.json` builds alone, but nothing else can import it.
- A file outside `src/` of an entry point is not part of it: ng-packagr only follows `entryFile`.

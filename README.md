# @mgremy

Nx monorepo of the `@mgremy/*` Angular libraries and their documentation site
([doc.mgremy.xyz](https://doc.mgremy.xyz)).

| Package                          | Content                                                             |
| -------------------------------- | ------------------------------------------------------------------- |
| `@mgremy/core`                   | Services, guards, pipes, resolvers, validators and utilities        |
| `@mgremy/styles`                 | Style recipes of the components and their precompiled CSS           |
| `@mgremy/ng-primitives`          | Styled components on [ng-primitives](https://angularprimitives.com) |
| `@mgremy/ng-primitives-extended` | Components ng-primitives does not provide                           |
| `@mgremy/plugin`                 | Nx preset and Angular application generator                         |

## Getting started

Requirements: Node 22 (`.nvmrc`) and pnpm (version in `packageManager`, enabled with
`corepack enable`).

```bash
pnpm install
pnpm exec nx sync
```

Start the documentation site on [http://localhost:4200](http://localhost:4200):

```bash
pnpm exec nx serve documentation
```

Lint, test and build everything:

```bash
pnpm exec nx run-many -t lint test build --all
```

## Contributing

[AGENTS.md](AGENTS.md) describes the architecture, the commands and the conventions of the
repository, and [docs/archi](docs/archi) holds one guide per topic. Commits follow the Conventional
Commits.

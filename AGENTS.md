# AGENTS.md

Guide for anyone working on this repository, human or AI agent. This file holds what applies to
every task: the stack, the commands, the architecture and the conventions. The detailed recipes live
in [`docs/archi/`](docs/archi), one file per topic: read the one matching your task before starting
(see [Documentation](#documentation)).

When in doubt, follow the existing code: consistency with what is already there wins over personal
preference.

## Overview

Nx monorepo publishing the `@mgremy/*` Angular libraries to npm, with their documentation site:

| Concern       | Technology                                                                        |
| ------------- | --------------------------------------------------------------------------------- |
| Monorepo      | Nx 23, pnpm 11 (`packageManager`), Node 22 (`.nvmrc`)                             |
| Framework     | Angular 22: standalone, signals, zoneless, `OnPush`                               |
| Headless UI   | [ng-primitives](https://angularprimitives.com)                                    |
| Styles        | Tailwind 4 (prefix `mg`, precompiled), [cva](https://cva.style) recipes           |
| Packaging     | ng-packagr (`@nx/angular:package`), secondary entry points                        |
| Tests         | Vitest with `@analogjs/vitest-angular` (jsdom), coverage v8 (Cobertura)           |
| Documentation | AnalogJS (static, markdown content), Shiki                                        |
| Quality       | ESLint (Nx flat config, angular-eslint), Prettier, dependency-cruiser, commitlint |
| Release       | Nx release (fixed versions, conventional commits), npm with provenance            |

## Commands

Run every command from the repository root.

```bash
pnpm install
pnpm exec nx sync
```

Lint, typecheck, test, build (one project with `nx run <project>:<target>`, the affected ones with
`nx affected -t ...`):

```bash
pnpm exec nx run-many -t lint typecheck test build --all
pnpm exec nx run-many -t test --all --coverage
pnpm run format:check
pnpm run lint:deps
```

Documentation site (http://localhost:4200):

```bash
pnpm exec nx serve documentation
```

Local npm registry (Verdaccio, port 4873) to try the packages or the plugin before a release, see
[release](docs/archi/ci-and-release.md#trying-the-packages-locally):

```bash
pnpm exec nx run @mgremy/nx_source:local-registry
```

## Architecture

### Projects

```
packages/                        Published to npm, released together
├── core/                        @mgremy/core: services, guards, pipes, resolvers, validators, utils
├── styles/                      @mgremy/styles: cva recipes + precompiled CSS (styles.css)
├── ng-primitives/               @mgremy/ng-primitives: mg* directives on ng-primitives, one entry point per component
├── ng-primitives-extended/      @mgremy/ng-primitives-extended: loader, navbar, table
└── plugin/                      @mgremy/plugin: Nx preset and Angular application generators
apps/
└── documentation/               Documentation site (doc.mgremy.xyz)
tools/
├── eslint/                      Shared ESLint config of the Angular projects
└── nx-source-plugin/            Local Nx plugin: sync generator of the documentation metadata
docker/documentation/            Image of the documentation site (nginx)
```

Every library has its secondary entry points as sub-folders (`packages/ng-primitives/button`,
`packages/core/guards`), imported as `@mgremy/<package>/<entry-point>` (paths in
`tsconfig.base.json`).

### Dependency rules

```
documentation (app) ──► ng-primitives-extended ──► ng-primitives ──► styles
        │                       │                                      ▲
        ├──► core               └──────────────────────────────────────┘
        └──► (sync generator output in tmp/)
plugin, nx-source-plugin (tooling) ──► tooling only
```

- Nx tags enforce the layers (`eslint.config.mjs`): `app` → `ui`, `core`; `ui` → `ui`; `core` →
  `core`; `tooling` → `tooling`.
- dependency-cruiser (`pnpm run lint:deps`) adds the folder rules: no cycle, packages and tools
  never import an app, an entry point uses another one through `@mgremy/<package>/<entry-point>`
  only (never its `src/lib`), apps never import package internals.
- The packages depend on each other and on Angular, ng-primitives or cva through `peerDependencies`
  only.

## Documentation

Read the matching file before working on a topic. They are plain Markdown, written for humans as
much as for agents.

| Read before...                                                                                 | File                                              |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| adding a package or an entry point, changing a `package.json`, `ng-package.json` or a peer dep | [libraries.md](docs/archi/libraries.md)           |
| writing or changing a style recipe, the library CSS, the dark mode or an animation             | [styles.md](docs/archi/styles.md)                 |
| choosing a color or a shade, adding a variant, changing the colors                             | [palette.md](docs/archi/palette.md)               |
| adding or changing an `mg*` directive, its config, its inputs or a component part              | [components.md](docs/archi/components.md)         |
| touching a service, a guard, a pipe or any entry point of `@mgremy/core`                       | [core.md](docs/archi/core.md)                     |
| changing the preset or the application generator, or their templates                           | [plugin.md](docs/archi/plugin.md)                 |
| working on the documentation site, its pages, the playgrounds or the metadata generator        | [documentation.md](docs/archi/documentation.md)   |
| writing a test, changing the test setup or the coverage                                        | [tests.md](docs/archi/tests.md)                   |
| changing a GitHub workflow, Codecov, the release or the publication                            | [ci-and-release.md](docs/archi/ci-and-release.md) |

The [documentation site](apps/documentation/src/content) is the user-facing documentation
(installation, usage of each library, component pages).

## Code conventions

- Standalone components and directives only, `ChangeDetectionStrategy.OnPush`, `inject()` over
  constructor injection, signal APIs (`input()`, `output()`, `model()`, `computed()`), no decorators
  `@Input` / `@Output`.
- Templates use the control flow (`@if`, `@for`, `@switch`), never the structural directives of
  `CommonModule`.
- Library selectors and classes are prefixed `mg` (`mgButton`, `MgButton`), the documentation app
  uses `app`.
- Members exposed to the template only are `protected`. Private members (fields and methods) are
  `private` and always prefixed with `_`: `private readonly _router = inject(Router)`.
- Comments explain why, not what. Public APIs have a JSDoc: the documentation reads it (see
  [components](docs/archi/components.md#jsdoc)).
- Prettier formats everything (100 columns, single quotes, one attribute per line, sorted imports
  and Tailwind classes): run `pnpm run format` instead of formatting by hand.
- Imports are grouped by the Prettier plugin: relative, then `@mgremy/*` and `ng-primitives/*`, then
  icons and translation, then the other packages, then Node built-ins.

## Tests

The essentials, always applicable. Details and recipes are in [tests.md](docs/archi/tests.md).

- Specs sit next to the file they test (`mg-button.spec.ts`), with Vitest globals (`describe`, `it`,
  `expect`).
- Directives are tested through a small host component rendering them, never by instantiating the
  class.
- Test our code, not ng-primitives or Angular: the classes of the recipe, the inherited variant, the
  config, the forwarded inputs.
- A test asserts the expected behaviour, never the current one, and is never skipped: a failing test
  means the code must be fixed, not the test.

## Git

- Commit messages follow Conventional Commits (commitlint): `feat:`, `fix:`, `refactor:`, `perf:`,
  `chore:`, `docs:`, `test:`, optional scope (`feat(styles): ...`). They drive the version bump and
  the changelog of the release.
- Husky runs lint-staged (ESLint and Prettier on the staged files) before each commit.
- Work on a branch, merge into `main` through a pull request. The CI checks the format, the
  dependency rules, and lints, builds and tests the affected projects (see
  [ci-and-release.md](docs/archi/ci-and-release.md)).

## Known pitfalls

- The documentation build needs `nx sync` first: the metadata of the components is generated in
  `tmp/` by a sync generator ([documentation](docs/archi/documentation.md#metadata-generator)).
- Adding, moving or deleting a markdown page is not seen by a running documentation server: stop it,
  delete `node_modules/.vite` and `apps/documentation/node_modules/.vite`, and start it again
  ([documentation](docs/archi/documentation.md#pitfalls)).
- A class missing the `mg:` prefix in a recipe is not in the library CSS: the component silently
  loses that style ([styles](docs/archi/styles.md#recipe-rules)).
- `ng-icon` sets its color in its own layer, which wins over ours: color an icon with
  `[--ng-icon__color:...]`, not `text-*` ([styles](docs/archi/styles.md#pitfalls)).
- A new entry point needs its path in `tsconfig.base.json`, or the other projects cannot import it
  ([libraries](docs/archi/libraries.md#adding-an-entry-point)).

<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

## General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns
  for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task
  through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling
  directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`,
  `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have
  this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the
  `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge
  cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you
  already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look
  up generator syntax

<!-- nx configuration end-->

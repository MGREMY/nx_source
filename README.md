# @mgremy

Nx monorepo of the `@mgremy/*` Angular libraries, published on npm, and of their documentation site
([doc.mgremy.xyz](https://doc.mgremy.xyz)).

The libraries give an Angular application its foundations (configuration, BFF authentication, theme,
translation...) and a set of styled, accessible components built on the headless
[ng-primitives](https://angularprimitives.com). The `@mgremy/plugin` Nx generators create a
workspace and an application already wired with them, made to run behind the .NET backend template
[my-app_back](https://github.com/MGREMY/my-app_back).

Architecture, conventions and step-by-step recipes (adding a component, a recipe, an entry point, a
service...) are documented in [AGENTS.md](AGENTS.md) and, topic by topic, in
[`docs/archi/`](docs/archi).

## Packages

| Package                          | Content                                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `@mgremy/core`                   | Services (config, runtime config, BFF auth, storage, theme, translation), guards, pipes, resolvers, validators, utilities |
| `@mgremy/styles`                 | Style recipes ([cva](https://cva.style)) of the components and their precompiled CSS                                      |
| `@mgremy/ng-primitives`          | Styled components on ng-primitives: `mg*` directives, one entry point per component                                       |
| `@mgremy/ng-primitives-extended` | Components ng-primitives does not provide                                                                                 |
| `@mgremy/plugin`                 | Nx preset and Angular application generator                                                                               |

The packages are released together and always share the same version.

## Tech stack

- **Framework**: Angular 22 (standalone, signals, zoneless)
- **Headless components**: ng-primitives
- **Styles**: Tailwind CSS 4 (classes prefixed `mg`, compiled once in `@mgremy/styles`), cva recipes
- **Monorepo**: Nx 23, pnpm
- **Packaging**: ng-packagr, secondary entry points
- **Documentation**: AnalogJS (static site, Markdown pages), Shiki
- **Tests**: Vitest with `@analogjs/vitest-angular`, v8 coverage
- **Quality**: ESLint, Prettier, dependency-cruiser, commitlint, Husky

## Using the libraries

The full guide is on the [documentation site](https://doc.mgremy.xyz): installation, configuration
of every service, and a page per component with a playground and its API.

### Components

```bash
pnpm add @mgremy/ng-primitives @mgremy/styles
```

The other dependencies (Angular CDK, ng-primitives, cva) are peer dependencies, installed by pnpm
and npm. `@mgremy/styles` is listed because the application imports its CSS, and pnpm only lets an
application import its own dependencies.

Import the library CSS in the global stylesheet:

```css
@import '@mgremy/styles';
```

It is plain CSS, already compiled: Tailwind is not needed. The library does not reset the browser
styles: use the reset of your choice, or Tailwind (`@import 'tailwindcss';` before the library).

Then use the directives on your own elements:

```typescript
import { MgButton } from '@mgremy/ng-primitives/button';

@Component({
  imports: [MgButton],
  template: `<button
    mgButton
    variant="primary"
    size="sm">
    Save
  </button>`,
})
export class SaveButton {}
```

The library classes are in the `components` layer: the styles of the application, and the Tailwind
utilities, always win over them. The dark mode follows the `dark` class (set by the theme service of
`@mgremy/core`), or the system preference.

### Core

```bash
pnpm add @mgremy/core
```

Each service is registered in `app.config.ts` by its `provide*Config()` function and injected
through its token (`THEME_SERVICE`, `AUTH_SERVICE`...).

### A new application

```bash
npx create-nx-workspace --preset=@mgremy/plugin
nx g @mgremy/plugin:app
```

The generated application uses every library, a runtime configuration, translations, a Docker image
and the GitHub workflows. The templates are opinionated: they expect the BFF gateway of
[my-app_back](https://github.com/MGREMY/my-app_back) in front of the application (served under
`/app/`).

## Prerequisites

- Node 22 (see `.nvmrc`)
- pnpm, at the version of `packageManager` in `package.json` (`corepack enable`)
- Docker, only to build the image of the documentation site

## Getting started

```bash
pnpm install
pnpm exec nx sync
```

`nx sync` generates the metadata of the components (inputs, outputs, documentation) read by the
documentation site, in `tmp/`. The build of the site runs it too.

### Run the documentation site

```bash
pnpm exec nx serve documentation
```

The site listens on [http://localhost:4200](http://localhost:4200). It imports the libraries from
their sources: a change in a component or a recipe shows up without building the packages.

After adding, moving or deleting a Markdown page, stop the server, delete `node_modules/.vite` and
`apps/documentation/node_modules/.vite`, and start it again: Vite caches the list of the pages.

### Lint, test and build

```bash
pnpm exec nx run-many -t lint test build --all   # every project
pnpm exec nx affected -t lint test build         # the projects changed since main
pnpm exec nx test ng-primitives                  # one project
pnpm run format                                  # Prettier
pnpm run lint:deps                               # dependency rules
```

The packages are built in `dist/packages/<name>`.

## Tests

Each package has its Vitest tests next to the files they test (`*.spec.ts`). The Angular libraries
run with `@analogjs/vitest-angular` on jsdom.

```bash
pnpm exec nx run-many -t test --all --coverage
```

Coverage reports (text summary, HTML and Cobertura) are written in `coverage/<project path>/`.
Conventions and recipes for writing tests are in [docs/archi/tests.md](docs/archi/tests.md).

### Continuous integration

`.github/workflows/pull_request.yml` runs on every pull request and every push to `main`: it checks
the formatting and the dependency rules, then lints, builds and tests the affected projects with
coverage, and uploads the `coverage` artifact.

### Codecov (optional)

Coverage can be sent to [Codecov](https://codecov.io), which then comments pull requests and adds
status checks:

1. Sign in to Codecov with GitHub and activate the repository (Codecov GitHub app).
2. In the repository, set the variable `CODECOV_ENABLED` to `true` (Settings > Secrets and
   variables > Actions > Variables).

No token is needed: the upload authenticates with OIDC. Each project is uploaded with its own flag,
and the projects a pull request does not test keep their last coverage.

## Release

The commits follow the [Conventional Commits](https://www.conventionalcommits.org): they decide the
next version and fill the changelog.

```bash
pnpm run release
git push --follow-tags
```

`pnpm run release` builds every project, bumps the version of every package, writes `CHANGELOG.md`,
commits and tags `v<version>`. Pushing the tag starts `.github/workflows/publish.yml`, which checks
everything again and publishes the packages to npm with provenance. A prerelease (`v1.2.3-beta.1`)
is published under the `next` dist-tag.

To try the packages before a release, a local npm registry (Verdaccio) is available on port `4873`:

```bash
pnpm exec nx run @mgremy/nx_source:local-registry
```

See [docs/archi/ci-and-release.md](docs/archi/ci-and-release.md#trying-the-packages-locally).

## Project structure

```
packages/
├── core/                    @mgremy/core
├── styles/                  @mgremy/styles: recipes (src/lib) and library CSS (src/styles.css)
├── ng-primitives/           @mgremy/ng-primitives: one folder per entry point (button, dialog...)
├── ng-primitives-extended/  @mgremy/ng-primitives-extended
└── plugin/                  @mgremy/plugin: preset and app generators, with their templates
apps/
└── documentation/           Documentation site
    ├── src/content/         Markdown pages: documentation/ (guides), browse/ (components)
    ├── src/playgrounds/     One playground per component
    └── src/examples/        Additional examples
tools/
├── eslint/                  Shared ESLint config of the Angular projects
└── nx-source-plugin/        Sync generator of the component metadata
docker/documentation/        Image of the documentation site
docs/archi/                  Architecture guides
```

## Docker

The image of the documentation site listens on port `8080` (unprivileged nginx):

```bash
docker build -f docker/documentation/Dockerfile -t mgremy-documentation .
docker run -p 8080:8080 mgremy-documentation
```

The site is then on [http://localhost:8080](http://localhost:8080). At startup, `runtime-config.sh`
fills `assets/config.json` with the environment variables of the container (`APP_API_URL`,
`APP_DEFAULT_LANGUAGE`); an unset variable falls back to the build-time value.

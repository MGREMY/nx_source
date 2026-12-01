---
name: Generators
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/plugin'
---

# Generators

**@mgremy/plugin** is an [Nx](https://nx.dev) plugin with two generators: a preset to create a
workspace, and an Angular application generator using the **@mgremy/\*** libraries.

> The templates are very opinionated: tooling, CI, Docker image, authentication and configuration
> are already chosen. They are made to be used with the .NET backend template
> [my-app_back](https://github.com/MGREMY/my-app_back): its BFF gateway serves the application under
> `/app/`, holds the session (`/bff/user`, `/bff/login`) and proxies the API.

## Preset

Creates an Nx workspace with pnpm:

```bash
npx create-nx-workspace --preset=@mgremy/plugin
```

The workspace comes with:

- the `apps/` and `libs/` folders, and the lint, test and build defaults of every project;
- ESLint, Prettier, commitlint and Husky (pre-commit and commit-msg hooks);
- dependency-cruiser, run by the `lint:deps` script;
- the pnpm configuration (`pnpm-workspace.yaml`).

### Options

| Option | Values             | Default  | Description                       |
| ------ | ------------------ | -------- | --------------------------------- |
| `ci`   | `github` \| `none` | `github` | Adds the GitHub Actions workflows |

With `github`, the pull request workflow lints, tests and builds the affected projects. The coverage
is uploaded to [Codecov](https://codecov.io) once the `CODECOV_ENABLED` repository variable is set
to `true`.

## Angular application

```bash
nx g @mgremy/plugin:app
```

Based on the **@nx/angular:application** generator, it adds:

- **@mgremy/core**, **@mgremy/ng-primitives** and **@mgremy/styles**, with Tailwind (PostCSS) and
  the global stylesheet importing them;
- an **app.config.ts** providing every [service](/documentation/core/services) of **@mgremy/core**
  (environment, runtime config, storage, theme, translation, auth through a BFF);
- the runtime configuration (`assets/config.json`) and the translation files (`i18n/en-US.json`,
  `i18n/fr-FR.json`);
- a Docker image served by nginx, which fills the runtime configuration from the environment
  variables of the container, and its GitHub workflow when the workspace uses the `github` CI;
- the coverage provider of the tests (`test --coverage`).

The application is served under `/app/`, the path the BFF routes to the front.

### Options

| Option       | Type      | Default | Description                         |
| ------------ | --------- | ------- | ----------------------------------- |
| `name`       | `string`  |         | Name of the application             |
| `tags`       | `string`  | `app`   | Tags of the project (used for lint) |
| `prefix`     | `string`  | `app`   | Prefix of the components            |
| `skipFormat` | `boolean` | `false` | Skips the formatting of the files   |

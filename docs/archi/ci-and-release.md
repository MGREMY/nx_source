# CI and release

> **Read this when** you change a GitHub workflow, the Codecov setup, the release or the publication
> of the packages.

## Workflows

| File                   | Trigger                               | What it does                                                                                                                                                                                           |
| ---------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pull_request.yml`     | Every pull request and push to `main` | Job `main`: format check, `lint:deps`, `nx sync`, `nx affected -t lint build`, `nx affected -t test --coverage`, uploads the `coverage` artifact. Job `codecov`: opt-in, calls `reusable_codecov.yml`. |
| `reusable_codecov.yml` | `workflow_call`                       | Downloads the `coverage` artifact and uploads each Cobertura file with its own flag, authenticated with OIDC.                                                                                          |
| `publish.yml`          | A pushed tag `v*.*.*`                 | `nx sync`, lint, test and build everything, then publishes every package to npm with provenance.                                                                                                       |

`nrwl/nx-set-shas` gives the affected base: the base of the pull request, or on `main` the last
commit with a successful run.

## Conventions

- GitHub forbids sub-folders in `.github/workflows`: reusable workflows are prefixed `reusable_` and
  named `"Reusable - <Name>"`. File names are snake_case.
- Permissions: `contents: read` at workflow level. A job needing more declares it itself
  (`id-token: write` on the `codecov` job and on `publish.yml`, `actions: read` for `nx-set-shas`).
- pnpm reads its version from `packageManager`, Node from `.nvmrc`. Installs are
  `--frozen-lockfile`.
- The workflows of `packages/plugin/src/generators/preset/lib/_files/add-ci` are the template given
  to the generated workspaces: keep them in line with the ones of this repository.

## Codecov

Disabled by default. To enable it:

1. link the repository on codecov.io (Codecov GitHub app);
2. set the repository variable `CODECOV_ENABLED` to `true`.

No token is stored: the upload uses OIDC. Each project is uploaded with its own flag, and
`codecov.yml` carries the last coverage of the projects a pull request does not test
(`carryforward`). `main` is tested on every push so that pull requests have a base to compare with.

## Release

The packages are released together with [Nx release](https://nx.dev/features/manage-releases)
(`nx.json`): `projectsRelationship: fixed`, version computed from the Conventional Commits since the
last tag, one workspace `CHANGELOG.md`.

```bash
pnpm run release
git push --follow-tags
```

`pnpm run release` (`nx release --skip-publish`) builds every project, bumps the versions (the
`package.json` of the packages in the sources and in `dist`, and their `@mgremy/*` peer ranges),
writes the changelog, commits and tags `v<version>`. Pushing the tag starts `publish.yml`. A
prerelease (`v1.2.3-beta.1`) is published under the `next` dist-tag, never `latest`.

## Trying the packages locally

The root project has a Verdaccio registry (`.verdaccio/config.yml`, storage in
`tmp/local-registry`):

```bash
pnpm exec nx run @mgremy/nx_source:local-registry
pnpm exec nx run-many -t build --all
pnpm exec nx release version <version> --dry-run=false --git-commit=false --git-tag=false
pnpm exec nx run-many -t nx-release-publish --all --registry=http://localhost:4873
```

Then create a workspace with `--registry=http://localhost:4873`
(`npx create-nx-workspace --preset=@mgremy/plugin`). Revert the version bump afterwards.

## Docker

`docker/documentation/` builds the image of the documentation site: it runs `nx sync` and the
production build, then an unprivileged nginx (port 8080) serves `dist/apps/documentation/browser` as
a single page application, with its security headers and the runtime configuration script. The
prerendered pages (`dist/apps/documentation/analog/public`) are not used by the image.

---
name: Overview
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core'
---

# Core

**@mgremy/core** is a set of services, guards, pipes, resolvers, validators and utilities for
Angular applications.

## Installation

```bash
pnpm add @mgremy/core
```

## Entry points

| Entry point                                               | Content                                                                |
| --------------------------------------------------------- | ---------------------------------------------------------------------- |
| [@mgremy/core](/documentation/core/services)              | Services: environment, config, auth, storage, theme, translation       |
| [@mgremy/core/guards](/documentation/core/guards)         | `authGuard`, `notAuthGuard`, `hasRoleGuard`                            |
| [@mgremy/core/pipes](/documentation/core/pipes)           | `arrayFilter`, `localizedDate`, `enumKeyValuePair`, `firstLetterUpper` |
| [@mgremy/core/resolvers](/documentation/core/resolvers)   | `paramResolver`                                                        |
| [@mgremy/core/validators](/documentation/core/validators) | `controlMatchValidator`                                                |
| [@mgremy/core/utils](/documentation/core/utils)           | `hasProperty`, `toURLSearchParams`, `zParse`                           |

The services are configured in **app.config.ts**: an application generated with
[@mgremy/plugin](/documentation/plugin/generator) comes with all of them.

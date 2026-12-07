# Packages Dependency Graph

This document describes the dependency structure of the `packages/` monorepo
workspace. It exists to prevent accidental circular dependencies and to make
the **allowed dependency direction** explicit for contributors.

## Packages

| Package             | Path                      | Purpose                                                     |
| ------------------- | ------------------------- | ----------------------------------------------------------- |
| `@greentrace/types`  | `packages/types/`         | Shared TypeScript types (no runtime deps, no internal deps) |
| `@greentrace/shared` | `packages/shared/`        | Shared runtime utilities (may depend on `types`)            |
| `@greentrace/sdk`    | `packages/greentrace-sdk/` | Client SDK (may depend on `types` and `shared`)             |
| @greentrace/test-mocks | packages/test-mocks/ | Shared test fixtures and mocks |

> Names above reflect intent. If a package is added or renamed, update this
> table and the allowed-direction matrix below.

## Allowed Dependency Direction

Dependencies flow **downward only**:

| From ↓ / To →     | types | shared | greentrace-sdk |
| ----------------- | :---: | :----: | :-----------: |
| **types**         |   —   |   ❌   |      ❌       |
| **shared**        |  ✅   |   —    |      ❌       |
| **greentrace-sdk** |  ✅   |   ✅   |       —       |

**Legend**

- ✅ allowed
- ❌ forbidden (would create a cycle or invert the dependency direction)
- — self

### Rules

1. `types` **must not** import from any other package in `packages/`.
2. `shared` **may** import from `types` only.
3. `greentrace-sdk` **may** import from `types` and `shared`.
4. Any reverse edge (e.g. `types` → `shared`) is a **violation** and CI must reject it.
5. Cycles of any length are forbidden.
6. Test mocks have no dependencies on other workspace packages.

## Generating the graph locally

If you have [pnpm](https://pnpm.io/) installed:

```bash
# List workspace packages
pnpm -r list --depth -1

# Show the workspace dependency tree
pnpm list -r --depth 5
npx dependency-cruiser --include-only "^packages/" --output-type dot packages \
  | dot -T svg > docs/packages-dependency-graph.svg
node scripts/check-package-deps.mjs
```

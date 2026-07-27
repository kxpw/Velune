# Public API Stability

Velune freezes the public JavaScript and TypeScript surface of every published
React entrypoint in [`public-api.json`](./public-api.json). The manifest records
runtime export names, component signatures, exported types, and their generated
declarations.

`pnpm verify` builds the packages and runs `pnpm api:check`. A mismatch means a
consumer-visible API changed and must be reviewed rather than accepted as
incidental build output.

For an intentional API change:

1. Build the packages with `pnpm build:packages`.
2. Run `pnpm api:update`.
3. Review `docs/public-api.json` and confirm only intended declarations changed.
4. Add a changeset that describes compatibility and migration impact.
5. Run `pnpm api:check` and the full verification suite.

During prereleases, breaking changes require explicit release notes. After the
stable release, removals and incompatible type changes require a major version;
additions remain eligible for minor versions and compatible fixes for patches.
Deprecated aliases stay in the manifest until their documented removal window.

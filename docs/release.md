# Release gates

Qualify the final main tree locally. Resolve applicable issues, PRs, dependency findings and failed workflow runs first. Confirm exact-main CI, Pages Actions and live version.json SHA/version. Dispatch only a new tag. The workflow publishes absolute tarball paths to the scoped registry, verifies integrity, independently installs and byte-compares all nine entry points, and rechecks gates before release. Never edit an existing tag. Verify npmjs.com independently.

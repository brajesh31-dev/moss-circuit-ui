# Distribution

| Channel | Verified v1.0.0 option |
| --- | --- |
| GitHub Pages | [Live field bench](https://brajesh31-dev.github.io/moss-circuit-ui/) and eight standalone demos. The [revision marker](https://brajesh31-dev.github.io/moss-circuit-ui/version.json) identifies the live repository commit. |
| GitHub Packages | [Eight leaves and the umbrella](https://github.com/users/brajesh31-dev/packages?repo_name=moss-circuit-ui) are all listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/moss-circuit-ui/releases/tag/v1.0.0) contains nine installable tarballs and `SHA256SUMS`. |
| Public npm and CDN | Separate channels. This guide does not claim a public npm or CDN publication. |

## Install an existing archive

Download the desired `.tgz` and `SHA256SUMS` from the same release. Verify the digest before installing. For example, for the Dew Fader:

~~~sh
archive=brajesh31-dev-moss-circuit-ui-dew-fader-1.0.0.tgz
sum="$(grep -F "$archive" SHA256SUMS)"
test -n "$sum" && printf '%s\n' "$sum" | sha256sum --check -
~~~

After verification, pass the archive path to `npm install --ignore-scripts` in the consuming project. A leaf registers only its tag. The umbrella registers all eight.

## Choose the registry deliberately

For a registry install, follow [installation](installation.md) and route the owner's npm scope to GitHub Packages. GitHub's listed version does not make the same package available on npmjs.com. Keep credentials out of commits, examples, issue reports and screenshots.

## Maintainer verification

`npm run pack` writes nine manifest-checked local archives and a checksum file. Local packing does not publish anything. The release workflow verifies an authorized exact revision, Pages and the repository queues before publishing. It checks authenticated package integrity and independent installs. See the [release checklist](release.md) before creating a version.

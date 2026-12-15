# Moss Circuit UI

[![CI](https://github.com/brajesh31-dev/moss-circuit-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/moss-circuit-ui/actions/workflows/ci.yml) · [MIT](LICENSE)

![Original illustration of wet bark, woody circuit traces, glowing dew, and ferns](docs/visuals/field-hero.svg)

**Eight tactile instruments from a damp woodland field bench.** Ride water down a leaf gutter, flip a bark latch, unfold a fern, and trace the connections in a small root network. Native Web Components with original moss, wood and dew art by [Brajesh Kumar](https://github.com/brajesh31-dev).

[Live field bench](https://brajesh31-dev.github.io/moss-circuit-ui/) · [Quickstart](#quickstart) · [Documentation](docs/README.md) · [Distribution](docs/distribution.md)

| **8 instruments** | **8 independent demos** | **9 package manifests** | **MIT** |
| --- | --- | --- | --- |
| Actual input and distinct material motion | Standalone HTML routes | Eight leaves and one umbrella | Original art and code |

## Contents

- [Instrument rack](#instrument-rack)
- [Motion studies](#motion-studies)
- [Quickstart](#quickstart)
- [Verified releases and packages](docs/distribution.md)
- [Documentation](#documentation)
- [Project checklist](docs/checklist.csv)

## Instrument rack

| Tool | Material action | Live demo | Independent package |
| --- | --- | --- | --- |
| [Dew Fader](dew-fader/README.md) | Slide a translucent drop down a wet leaf while the collecting pool broadens behind it. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/dew-fader/) | `@brajesh31-dev/moss-circuit-ui-dew-fader` |
| [Bark Toggle](bark-toggle/README.md) | Flip a carved bark latch and watch its copper contact light after the arm settles. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/bark-toggle/) | `@brajesh31-dev/moss-circuit-ui-bark-toggle` |
| [Mycelium Matrix](mycelium-matrix/README.md) | Select any combination of four roots and trace independent lit paths across the moss. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/mycelium-matrix/) | `@brajesh31-dev/moss-circuit-ui-mycelium-matrix` |
| [Canopy Shutter](canopy-shutter/README.md) | Open four slats in a deliberate stagger, and let daylight through the gap. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/canopy-shutter/) | `@brajesh31-dev/moss-circuit-ui-canopy-shutter` |
| [Spore Sifter](spore-sifter/README.md) | Pick one of three mesh sizes and see different seed classes fall through the tray. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/spore-sifter/) | `@brajesh31-dev/moss-circuit-ui-spore-sifter` |
| [Fern Ratchet](fern-ratchet/README.md) | Unfold or fold up to five frond pairs while a toothed wheel follows the step. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/fern-ratchet/) | `@brajesh31-dev/moss-circuit-ui-fern-ratchet` |
| [Lichen Selector](lichen-selector/README.md) | Move a specimen marker among three original lichen silhouettes. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/lichen-selector/) | `@brajesh31-dev/moss-circuit-ui-lichen-selector` |
| [Peat Pressure](peat-pressure/README.md) | Press the spring against the wet peat cutaway with a direct drag or native range. | [Try](https://brajesh31-dev.github.io/moss-circuit-ui/peat-pressure/) | `@brajesh31-dev/moss-circuit-ui-peat-pressure` |

## Motion studies

![Original vector studies of dew pooling, branch traces and peat compression](docs/visuals/choreography.svg)

*A visual field plate, not a screenshot.* The green droplet arrives before its pool broadens; roots illuminate separately; a heavy platen compresses peat and the surface settles behind it. See [choreography](docs/choreography.md) and [accessible input](docs/accessibility.md).

## Quickstart

Serve your HTML over HTTP. The deployed module URL follows the Pages preview rather than a pinned release.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/moss-circuit-ui/mycelium-matrix/mycelium-matrix.js"></script>
<moss-mycelium-matrix></moss-mycelium-matrix>
~~~

~~~js
import '@brajesh31-dev/moss-circuit-ui-mycelium-matrix';
const matrix = document.querySelector('moss-mycelium-matrix');
matrix.addEventListener('moss-change', ({detail}) => console.log(detail.branches));
~~~

Use the [verified v1.0.0 GitHub Release or GitHub Packages](docs/distribution.md), or run `npm run pack` for checksum-listed local archives. [Installation and all eight package names](docs/installation.md) · [API and callbacks](docs/components.md).

## Documentation

| Explore | Integrate | Maintain |
| --- | --- | --- |
| [Doc index](docs/README.md) | [Architecture](docs/architecture.md) | [Verification](docs/verification.md) |
| [Choreography](docs/choreography.md) | [Authoring callbacks](docs/authoring.md) | [Release](docs/release.md) |
| [Accessibility](docs/accessibility.md) | [Custom Elements Manifest](custom-elements.json) | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) |

Node 22+ for repository tools; Playwright and Chromium for browser checks. There are no runtime dependencies. Package builds are not remote publication; verify GitHub Releases, GitHub Packages and public npm separately. This is a visual interface, not a real biological, agricultural or electrical measurement product.

Original art and code © 2026 Brajesh Kumar. [MIT](LICENSE) · [Provenance](NOTICE) · [Community conduct](docs/code-of-conduct.md).

# Installation

Use browser modules over HTTP, not file URLs. A Pages URL follows the current preview; use an already verified release archive or reviewed module for an immutable install.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/moss-circuit-ui/dew-fader/dew-fader.js"></script>
<moss-dew-fader></moss-dew-fader>
~~~

Run npm run pack and verify (cd artifacts && sha256sum --check SHA256SUMS). Select a checksum-bearing local archive or authorized remote exact version.

~~~sh
npm install @brajesh31-dev/moss-circuit-ui-dew-fader@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-bark-toggle@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-mycelium-matrix@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-canopy-shutter@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-spore-sifter@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-fern-ratchet@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-lichen-selector@1.0.0
npm install @brajesh31-dev/moss-circuit-ui-peat-pressure@1.0.0
~~~

These are alternatives, not a sequence. Package claims depend on the desired registry. For GitHub Packages, configure the scoped registry and authorized token locally/in CI, never in source. The umbrella is @brajesh31-dev/moss-circuit-ui. Read [distribution](distribution.md).

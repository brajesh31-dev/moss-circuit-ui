# Installation

Use browser modules over HTTP, not file URLs. A Pages URL follows the current preview; use an already verified release archive or reviewed module for an immutable install.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/moss-circuit-ui/dew-fader/dew-fader.js"></script>
<moss-dew-fader></moss-dew-fader>
~~~

For an existing release archive, follow [the checksum instructions](distribution.md#install-an-existing-archive). To build your own local packages instead, run `npm run pack` and verify with `(cd artifacts && sha256sum --check SHA256SUMS)`.

For GitHub Packages, add the owner scope to the consumer project's `.npmrc`:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Follow [GitHub's npm registry authentication guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry). Keep credentials in local npm settings or an authorized CI secret. Once the scope resolves to GitHub Packages, choose one of these exact versioned installs:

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

These are alternatives, not a sequence. For all eight elements, install `@brajesh31-dev/moss-circuit-ui@1.0.0` instead. Then import the selected module on the client. See [all verified distribution channels](distribution.md).

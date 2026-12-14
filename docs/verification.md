# Verification

Use Node 22+ and a tooling environment with Playwright and Chromium. The components need no runtime dependency installation.

~~~sh
tools="$(mktemp -d)"
npm install --prefix "$tools" --ignore-scripts playwright@1.62.1
"$tools/node_modules/.bin/playwright" install chromium
npm test
npm run build
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
NODE_PATH="$tools/node_modules" npm run test:browser
~~~

Set CHROMIUM_PATH for an already available browser. Test all eight direct demo routes, actual controls and range/gesture commits, a reduced end pose, and cold isolated tarball installs. Hosted success and remote package availability are independent from these commands.

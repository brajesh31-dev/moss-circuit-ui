# Contributing to Moss Circuit

Keep the eight instruments independently importable. A standalone demo must still work without the umbrella or the gallery. Preserve the original art and state contracts unless a change explicitly revises them. Use original or compatible, documented assets and preserve any required notices.

## Reproduce and verify

1. Open the affected standalone demo, then the field bench. Note the exact commit or package version, browser, input method and motion preference.
2. Record both the public value and the visual state before, during and after the gesture. For example, dew should travel before the pool broadens; a cancelled Peat Pressure gesture restores the old value without a commit.
3. Check the keyboard path, a narrow mobile layout and reduced motion. A transient layer or color change must not be the only way to read state. Test that a focusable control can still be operated when the decorative motion is skipped.

~~~sh
npm test
npm run build
npm run pack
# Put Playwright on NODE_PATH and set CHROMIUM_PATH if required by your setup.
npm run test:browser
~~~

See [verification](docs/verification.md) for the exact test coverage. The offline install checks should cover one independent tag per leaf and all eight from the umbrella. Do not treat package creation or a local browser test as authorization to publish.

## Prepare a reviewable change

Use one meaningful file per commit and keep source, generated previews and packages in their intended locations. For motion changes, attach an authentic short recording or frames and list the exact behavior checked. For an input issue, share fictional values and a minimal interaction sequence. The [support guide](SUPPORT.md) lists what to include; confidential reports belong in the [security process](SECURITY.md), not a public issue.

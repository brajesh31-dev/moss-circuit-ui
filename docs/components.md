# Component API

Leaves register one native browser custom element each. The umbrella registers all eight. Property assignments update local state without dispatching. The user event `moss-change` bubbles and crosses the shadow root.

| Tag | Public state | Event detail |
| --- | --- | --- |
| `moss-dew-fader` | `flow: 0–100` | `{flow}` |
| `moss-bark-toggle` | `latched: boolean` | `{latched}` |
| `moss-mycelium-matrix` | `branches: array of oak, pine, fern, reed` | `{branches}` |
| `moss-canopy-shutter` | `opening: 0–100` | `{opening}` |
| `moss-spore-sifter` | `mesh: fine, medium, coarse` | `{mesh}` |
| `moss-fern-ratchet` | `level: 0–5` | `{level}` |
| `moss-lichen-selector` | `lichen: shell, frill, cup` | `{lichen}` |
| `moss-peat-pressure` | `pressure: 0–100` | `{pressure}` |

A slider previews on native input and emits when committed. Peat Pressure commits once after direct drag and restores pre-gesture state on cancellation. Button and select controls emit on actual activation. Mycelium branches are deduplicated, filtered to known names and returned as a copied array. Ratchet clamps each integer step and disables unavailable moves. Material effects are not inputs or proof of application-level operations.

# Architecture

Each root-level instrument contains a standalone native module, browser demo, package manifest, README and MIT license. Browser modules are side-effect registrations by design. Their Shadow DOM separates light plant layers, woodworking marks, native controls and vector fields. The umbrella imports all eight; there is no central source directory or server/runtime dependency.

Numeric and selection properties own actual local state. CSS transitions illustrate that state without involving network calls. Peat Pressure handles direct pointer/touch gestures and a native range. It maintains a separate visual displacement, damps velocity and cancels animation frames when settled, detached, or switched to reduced motion. Cancellation restores the pre-gesture value without an action event.

Build emits static routes and an exact version.json. Archive output consists of nine manifest-verified tarballs and SHA-256 checksums.

## Peat Pressure: semantic input and visual settling

The native range and captured direct gesture share one committed pressure value. The moving platen is only a visual interpretation of that state. A listener should use the composed `moss-change` event, not the distance of an animated plate.

~~~mermaid
flowchart TD
  A[Pointer contact or native range] --> B{Direct gesture or native input?}
  B -->|Direct gesture| C[Hold original value and preview pressure]
  C -->|Cancel| D[Restore original value without an event]
  C -->|Release| E[Commit bounded pressure once]
  B -->|Native commit| E
  E --> F[Publish the semantic moss-change event]
  E --> G{Reduced motion?}
  G -->|Yes| H[Apply final visual state immediately]
  G -->|No| I[Run damped follow-through until settled]
~~~

When the component disconnects, any pending animation frames stop. The public value remains stable while decorative layers settle. Other controls own independent local state: toggling a bark latch never changes the root matrix, and updating a mesh never moves the canopy. Add shared coordination in the host rather than coupling the packages.

The browser gallery is a visual instrument rack, not code for measuring living material, moisture or electrical signals. [State and event fields](components.md) describe the supported values.

# Authoring callbacks

Import on the client and wait for registration before assigning properties. Treat the component UI event as input to your application, not a completed remote task.

~~~js
import '@brajesh31-dev/moss-circuit-ui-mycelium-matrix';
await customElements.whenDefined('moss-mycelium-matrix');
const panel = document.querySelector('moss-mycelium-matrix');
const life = new AbortController();
panel.branches = ['oak'];
panel.addEventListener('moss-change', ({ detail }) => {
  console.log('Selected specimen roots:', detail.branches);
}, { signal: life.signal });
// At route teardown, call life.abort().
~~~

A property assignment does not emit. Button/selector actions and committed inputs do. Range and direct dragging can preview visually without flooding your application. Preserve the named native focus and status output.

# React fundamentals (Activity 1)

    npm install
    npm run dev        # http://localhost:5173
    npm test && npm run lint && npm run build

- **JSX** describes the interface in TypeScript and compiles to function calls; `{}` inserts values.
- **Props** are inputs from a parent. `Counter` gets `label` and `step`; `TodoList` gets its data and callbacks. A component never changes its props.
- **State** (`useState`) is memory owned by a component. Setting it renders the component again. Both counters have separate state.
- **Effects** (`useEffect`) synchronise with something outside React. Here one effect saves the to-dos to browser storage when they change.

Lists use each to-do's id as the key, so React keeps the right row when items are removed. Nothing changes the DOM directly.

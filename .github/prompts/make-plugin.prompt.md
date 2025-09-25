---
mode: agent
---

Short guide for `makePlugin` (for contributors).

What it does

- `makePlugin(execute)` returns a `Plugin` function. A `Plugin` is an async function that receives `CommandData` plus any plugin-specific input and returns some value that will be injected into command execution.
- `after(left, right)` composes two plugins: it runs `left`, then passes its result merged into `data` for `right`.

Contract

- `makePlugin<T, U>(execute: (data: T & CommandData) => Promise<U>): Plugin<T, U>`
- `Plugin<T, U>` is `(data: T & CommandData) => Promise<U>`
- `PluginsExecuted<Plugins>` maps plugin keys to their resolved return types (used by `makeCommand` to type injected values).

Quick tips

- Plugins are simple async helpers used to compute or fetch values (e.g. `commands` list) before command execution.
- Use `after` to chain plugins when one depends on another's output.
- Check for missing plugin output if loader might not supply it.

Examples (short)

- Basic plugin:

```ts
export default makePlugin(async ({ globals }) => {
  return { commands: globals.commands };
});
```

- Compose two plugins:

```ts
const a = makePlugin(async (d) => ({ x: 1 }));
const b = makePlugin(async (d) => ({ y: d.x + 1 }));
const composed = after(a, b);
```

Tests

- Call plugin with a fake `CommandData` and assert returned object shape.

Files

- `utils/plugin.ts`, `plugins/all-commands.ts`

---
mode: agent
---

Short guide for `makeCommand` (for contributors).

What it does

- Wraps an `execute` function with metadata: `name`, `description`, optional `meta` and `plugins`.
- Returns a callable command that also exposes those properties.

Contract

- Input: `{ name, description, meta?, plugins? }` and `execute(data)`.
- `execute` receives `CommandData` ({ client, inter, args, globals }) plus plugin-injected values.
- Output: callable `Command` (the function) with attached config.

Quick tips

- Always defer or reply quickly to avoid timeouts (`inter.deferReply()` / `inter.editReply`).
- Guard missing context (`if (!client.user || !inter.member) return;`).
- Use `plugins` in the config to receive extra injected values (e.g. `commands`).

Examples (short)

- Ping:

```ts
export default makeCommand(
  { name: 'ping', description: 'Get the ping of the bot!' },
  async ({ client, inter }) => {
    await inter.editReply('Ping?');
    inter.editReply(`Pong! API Latency is <${Math.round(client.ws.ping)}ms>`);
  },
);
```

- Help (uses plugin `commands`):

```ts
export default makeCommand(
  {
    name: 'help',
    description: 'Get the list of commands!',
    meta: { showHelp: true },
    plugins: { commands },
  },
  async ({ client, inter, commands }) => {
    if (!client.user || !inter.member) return;
    const list = commands.map((c) => `\`${c.name}\``).join(' | ');
    inter.editReply({ content: `Enabled - ${commands.length}\n${list}` });
  },
);
```

When to add runtime checks

- If a plugin might be missing or loader can misconfigure, check for the injected values before using them.

Tests

- Mock `client` and `inter`, call `execute`, assert `inter.editReply` called with expected output.

Files

- `utils/command.ts`, `commands/core/ping.ts`, `commands/core/help.ts`

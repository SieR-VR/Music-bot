import type { Client, CommandInteraction } from 'discord.js';
import type { Plugin, PluginsExecuted } from './plugin';

export interface CommandData {
  client: Client;
  inter: CommandInteraction;

  args: string[];
  globals: {
    commands: Command[];
  };
}

export interface Command<
  Plugins extends Record<string, Plugin<CommandData, any>> = {},
  Meta extends object = object,
> {
  name: string;
  description: string;

  meta?: Meta;
  plugins?: Plugins;

  (data: CommandData & PluginsExecuted<Plugins>): Promise<void> | void;
}

export function makeCommand<
  Plugins extends Record<string, Plugin<CommandData, any>>,
  Meta extends object = {},
>(
  configs: {
    name: string;
    description: string;
    meta?: Meta;
    plugins?: Plugins;
  },
  execute: (data: CommandData & PluginsExecuted<Plugins>) => Promise<void> | void,
): Command<Plugins, Meta> {
  return Object.assign(execute, configs);
}

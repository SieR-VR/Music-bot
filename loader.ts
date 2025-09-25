import { readdirSync } from 'fs';
import { Collection } from 'discord.js';
import { useMainPlayer } from 'discord-player';

import config from '@config';

import { client, app } from './main';
import { type Command, type Context, t } from './utils';

const player = useMainPlayer();

const discordEvents = readdirSync('./events/Discord/').filter((file) => file.endsWith('.js'));
const playerEvents = readdirSync('./events/Player/').filter((file) => file.endsWith('.js'));

for (const file of discordEvents) {
  const DiscordEvent = require(`./events/Discord/${file}`);
  const txtEvent = `< -> > [Loaded Discord Event] <${file.split('.')[0]}>`;
  parseLog(txtEvent);

  client.on(file.split('.')[0], DiscordEvent.bind(null, client));
  delete require.cache[require.resolve(`./events/Discord/${file}`)];
}

for (const file of playerEvents) {
  const PlayerEvent = require(`./events/Player/${file}`);
  const txtEvent = `< -> > [Loaded Player Event] <${file.split('.')[0]}>`;
  parseLog(txtEvent);
  player.events.on(file.split('.')[0], PlayerEvent.bind(null));
  delete require.cache[require.resolve(`./events/Player/${file}`)];
}

readdirSync('./commands/').forEach((dirs) => {
  const commands = readdirSync(`./commands/${dirs}`).filter((files) => files.endsWith('.js'));

  for (const file of commands) {
    const command: Command = require(`./commands/${dirs}/${file}`);
    if (command.name && command.description) {
      commandsArray.push(command);
      const txtEvent = `< -> > [Loaded Command] <${command.name.toLowerCase()}>`;
      parseLog(txtEvent);

      context.commands.set(command.name.toLowerCase(), command);
      delete require.cache[require.resolve(`./commands/${dirs}/${file}`)];
    } else {
      const txtEvent = `< -> > [Failed Command] <${command.name.toLowerCase()}>`;
      parseLog(txtEvent);
    }
  }
});

client.on('ready', (client) => {
  if (config.app.global) client.application.commands.set(commandsArray);
  else if (config.app.guild) client.guilds.cache.get(config.app.guild)?.commands.set(commandsArray);
});

async function parseLog(txtEvent: string) {
  console.log(txtEvent);
}

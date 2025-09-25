import config from '@config';

import { Player } from 'discord-player';
import { Client, GatewayIntentBits } from 'discord.js';
import { YoutubeiExtractor } from 'discord-player-youtubei';

export const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.MessageContent,
  ],
});

const player = new Player(client);
player.extractors.register(YoutubeiExtractor, {});

client.login(config.app.token).catch(async (e) => {
  if (e.message === 'An invalid token was provided.') {
    throw new Error(
      '\n\t   ❌ Invalid Token Provided! ❌ \n\tChange the token in the config file\n',
    );
  } else {
    console.error('❌ An error occurred while trying to login to the bot! ❌ \n', e);
  }
});

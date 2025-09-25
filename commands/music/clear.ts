import { EmbedBuilder } from 'discord.js';

import { makeCommand, t } from '@/utils';
import { NeedsPlaying } from '@/plugins/player';

export default makeCommand(
  {
    name: 'clear',
    description: 'Clear all the music in the queue',

    plugins: {
      player: NeedsPlaying,
    },
  },
  async ({ inter, player: { queue } }) => {
    if (!queue.tracks.toArray()[1]) {
      inter.editReply({
        content: `No music in the queue after the current one <${inter.member}>... try again ? <❌>`,
      });
      return;
    }

    queue.tracks.clear();

    const clearEmbed = new EmbedBuilder()
      .setAuthor({ name: `The queue has just been cleared <🗑️>` })
      .setColor('#2f3136');

    inter.editReply({ embeds: [clearEmbed] });
  },
);

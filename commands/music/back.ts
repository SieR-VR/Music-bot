import { EmbedBuilder } from 'discord.js';

import { makeCommand, t } from '@/utils';
import { NeedsPlaying } from '@/plugins/player';

export default makeCommand(
  {
    name: 'back',
    description: 'Go back to the last song played',

    plugins: {
      player: NeedsPlaying,
    },
  },
  async ({ inter, player: { queue } }) => {
    if (!queue.history.previousTrack) {
      inter.editReply({
        content: `There was no music played before <${inter.member}>... try again ? <❌>`,
      });
      return;
    }

    await queue.history.back();

    const backEmbed = new EmbedBuilder()
      .setAuthor({ name: `Playing the previous track <✅>` })
      .setColor('#2f3136');

    inter.editReply({ embeds: [backEmbed] });
  },
);

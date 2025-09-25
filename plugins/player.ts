import { useMainPlayer, useQueue } from 'discord-player';

import RequireGuild from './require-guild';
import { makePlugin, after } from '@/utils/plugin';

const Player = after(
  RequireGuild,
  makePlugin(async (guild) => {
    const player = useMainPlayer();
    let queue = useQueue(guild);

    if (!queue) {
      queue = player.nodes.create(guild);
    }

    return { player, queue };
  }),
);

export default Player;

export const NeedsPlaying = after(Player, async ({ inter, player, queue }) => {
  if (!inter.guild) throw new Error('No guild found');

  if (!queue?.isPlaying()) {
    inter.editReply({
      content: `No music currently playing <${inter.member}>... try again ? <❌>`,
    });
  }

  return { player, queue };
});

const { EmbedBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { Translate } = require('../../process_tools');

export default makeCommand(
  { name: 'shuffle', description: 'Shuffle the queue' },
  async ({ inter }) => {
    const queue = useQueue(inter.guild);
    if (!queue?.isPlaying())
      return inter.editReply({
        content: `No music currently playing <${inter.member}>... try again ? <❌>`,
      });

    if (!queue.tracks.toArray()[0])
      return inter.editReply({
        content: `No music in the queue after the current one <${inter.member}>... try again ? <❌>`,
      });

    queue.tracks.shuffle();

    const embed = new EmbedBuilder()
      .setColor('#2f3136')
      .setAuthor({ name: `Queue shuffled <${queue.tracks.size}> song(s)! <✅>` });

    return inter.editReply({ embeds: [embed] });
  },
);

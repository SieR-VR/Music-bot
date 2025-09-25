import { ApplicationCommandOptionType, EmbedBuilder } from 'discord.js';
import { useQueue } from 'discord-player';

export default makeCommand(
  { name: 'jump', description: 'Jumps to particular track in queue' },
  async ({ inter }) => {
    const queue = useQueue(inter.guild);
    if (!queue?.isPlaying())
      return inter.editReply({
        content: `No music currently playing <${inter.member}>... try again ? <❌>`,
      });

    const track = inter.options.getString('song');
    const number = inter.options.getNumber('number');
    if (!track && !number)
      inter.editReply({
        content: `You have to use one of the options to jump to a song <${inter.member}>... try again ? <❌>`,
      });

    let trackName;
    if (track) {
      const toJump = queue.tracks
        .toArray()
        .find((t) => t.title.toLowerCase() === track.toLowerCase() || t.url === track);
      if (!toJump)
        return inter.editReply({
          content: `could not find <${track}> <${inter.member}>... try using the url or the full name of the song ? <❌>`,
        });

      queue.node.jump(toJump);
      trackName = toJump.title;
    } else if (number) {
      const index = number - 1;
      const name = queue.tracks.toArray()[index].title;
      if (!name)
        return inter.editReply({
          content: `This track does not seem to exist <${inter.member}>...  try again ? <❌>`,
        });

      queue.node.jump(index);
      trackName = name;
    }

    const jumpEmbed = new EmbedBuilder()
      .setAuthor({ name: `Jumped to <${trackName}> <✅>` })
      .setColor('#2f3136');

    inter.editReply({ embeds: [jumpEmbed] });
  },
);

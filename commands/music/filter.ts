import { ApplicationCommandOptionType, EmbedBuilder } from 'discord.js';
import { AudioFilters, useQueue } from 'discord-player';

export default makeCommand(
  { name: 'filter', description: 'Add a filter to your track' },
  async ({ inter }) => {
    const queue = useQueue(inter.guild);
    if (!queue?.isPlaying())
      return inter.editReply({
        content: `No music currently playing <${inter.member}>... try again ? <❌>`,
      });

    const actualFilter = queue.filters.ffmpeg.getFiltersEnabled()[0];
    const selectedFilter = inter.options.getString('filter');

    const filters = [];
    queue.filters.ffmpeg.getFiltersDisabled().forEach((f) => filters.push(f));
    queue.filters.ffmpeg.getFiltersEnabled().forEach((f) => filters.push(f));

    const filter = filters.find((x) => x.toLowerCase() === selectedFilter.toLowerCase().toString());

    let msg =
      `This filter doesn't exist <${inter.member}>... try again ? <❌ \n>` +
      (actualFilter ? `Filter currently active: <**${actualFilter}**. \n>` : '') +
      `List of available filters:`;
    filters.forEach((f) => (msg += `- **${f}**`));

    if (!filter) return inter.editReply({ content: msg });

    await queue.filters.ffmpeg.toggle(filter);

    const filterEmbed = new EmbedBuilder()
      .setAuthor({
        name: `The filter <${filter}> is now <${queue.filters.ffmpeg.isEnabled(filter) ? 'enabled' : 'disabled'}> <✅\n> *Reminder: the longer the music is, the longer this will take.*`,
      })
      .setColor('#2f3136');

    return inter.editReply({ embeds: [filterEmbed] });
  },
);

const { EmbedBuilder } = require('discord.js');
const { useQueue } = require('discord-player');
const { Translate } = require('../../process_tools');

export default makeCommand(
  { name: 'save', description: 'Save the current track!' },
  async ({ inter }) => {
    const queue = useQueue(inter.guild);
    if (!queue?.isPlaying())
      return inter.editReply({
        content: `No music currently playing <${inter.member}>... try again ? <❌>`,
      });

    const embed = new EmbedBuilder()
      .setColor('#2f3136')
      .setTitle(`:arrow_forward: ${queue.currentTrack.title}`)
      .setURL(queue.currentTrack.url)
      .addFields(
        {
          name: 'Duration <:hourglass:>',
          value: `\`${queue.currentTrack.duration}\``,
          inline: true,
        },
        {
          name: 'Song by:',
          value: `\`${queue.currentTrack.author}\``,
          inline: true,
        },
        {
          name: 'Views <:eyes:>',
          value: `\`${Number(queue.currentTrack.views).toLocaleString()}\``,
          inline: true,
        },
        { name: 'Song <URL>:', value: `\`${queue.currentTrack.url}\`` },
      )
      .setThumbnail(queue.currentTrack.thumbnail)
      .setFooter({
        text: `From the server <${inter.member.guild.name}>`,
        iconURL: inter.member.guild.iconURL({ dynamic: false }),
      });

    inter.member
      .send({ embeds: [embed] })
      .then(async () => {
        return inter.editReply({
          content: `I have sent you the music in private messages <✅>`,
        });
      })
      .catch(async () => {
        return inter.editReply({
          content: `Unable to send you a private message... try again ? <❌>`,
        });
      });
  },
);

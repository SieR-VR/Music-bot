import { EmbedBuilder } from 'discord.js';
import { makeCommand } from 'utils';

import commands from '@/plugins/all-commands';

export default makeCommand(
  {
    name: 'help',
    description: 'Get the list of commands!',
    meta: { showHelp: true },
    plugins: {
      commands,
    },
  },
  async ({ client, inter, commands }) => {
    if (!client.user || !inter.member) return;

    const embed = new EmbedBuilder()
      .setColor('#ff0000')
      .setAuthor({
        name: client.user.username,
        iconURL: client.user.displayAvatarURL({ size: 1024 }),
      })
      .setDescription(
        'This code comes from a <GitHub> project <[ZerioDev/Music-bot](https://github.com/ZerioDev/Music-bot)>.<\n>The use of this one is possible while keeping the credits for free.<\n>If you want to remove the credits join the Discord support server. <[here](https://discord.gg/5cGSYV8ZZj)>)',
      )
      .addFields([
        {
          name: `Enabled - ${commands.length}`,
          value: commands.map((x) => `\`${x.name}\``).join(' | '),
        },
      ])
      .setTimestamp()
      .setFooter({
        text: 'Music comes first - Made with heart by the Community <❤️>',
        iconURL: inter.member.avatar ?? undefined,
      });

    inter.editReply({ embeds: [embed] });
  },
);

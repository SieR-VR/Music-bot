import { config } from 'dotenv';
config();

export default {
  app: {
    token: process.env.DISCORD_TOKEN,
    playing: 'by the Community ❤️',
    global: true,
    guild: process.env.GUILD_ID,
    extraMessages: false,
    loopMessage: false,
    lang: 'ko',
    enableEmojis: false,
  },

  emojis: {
    back: '⏪',
    skip: '⏩',
    ResumePause: '⏯️',
    savetrack: '💾',
    volumeUp: '🔊',
    volumeDown: '🔉',
    loop: '🔁',
  },

  opt: {
    DJ: {
      enabled: false,
      roleName: '',
      commands: [],
    },
    Translate_Timeout: 10000,
    maxVol: 100,
    spotifyBridge: true,
    volume: 75,
    leaveOnEmpty: true,
    leaveOnEmptyCooldown: 30000,
    leaveOnEnd: true,
    leaveOnEndCooldown: 30000,
    discordPlayer: {
      ytdlOptions: {
        quality: 'highestaudio',
        highWaterMark: 1 << 25,
      },
    },
  },
};

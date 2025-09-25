import ms from 'ms';
import { makeCommand, t } from 'utils';

export default makeCommand(
  {
    name: 'ping',
    description: 'Get the ping of the bot!',
  },
  async ({ client, inter }) => {
    await inter.editReply('Ping?');

    const latency = client.ws.ping;
    const lastHeartbeat = client.ws.shards.first()?.lastPingTimestamp;

    if (lastHeartbeat) {
      inter.editReply(
        `Pong! API Latency is <${Math.round(latency)}ms 🛰️>, last heartbeat calculated <${ms(Date.now() - lastHeartbeat, { long: true })}> ago`,
      );
      return;
    }

    inter.editReply(`Pong! API Latency is <${Math.round(client.ws.ping)}ms 🛰️>`);
  },
);

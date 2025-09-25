import { makePlugin } from '@/utils/plugin';

export default makePlugin(async ({ inter }) => {
  if (!inter.guild) throw new Error('[Plugin] require-guild: No guild found');

  return inter.guild;
});

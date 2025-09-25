import { makePlugin } from '@/utils/plugin';

export default makePlugin(async ({ globals }) =>
  globals.commands.filter((x) => x.meta && 'showHelp' in x.meta && x.meta.showHelp),
);

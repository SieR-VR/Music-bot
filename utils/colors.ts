import config from '@config';

export function genConfigError(dict: keyof typeof config = 'app', key = 'token', error = '') {
  try {
    if (!config[dict]) {
      throw new Error(
        `\n\n❌ The ${dict} object is incorrect or does not exist in the config file! ❌\n\n`,
      );
    }
    if (!config[dict][key]) {
      throw new Error(
        `\n\n❌ The ${key} key is incorrect or does not exist in the ${dict} object in the config file! ❌\n\n`,
      );
    }

    (async () => {
      console.error(
        Colors.red(`\n
        ${error}\n`) +
          Colors.white(`${dict}: `) +
          Colors.magenta(`{`),
      );

      for (let [k, v] of Object.entries(config[dict])) {
        console.error(
          Colors.green(`\t${k}: `) +
            (k != key
              ? Colors.blue(`'${v}'`)
              : Colors.yellow(`> > >`) + Colors.red(`'${v}'`) + Colors.yellow(`< < <`)),
        );
      }
      console.error(Colors.magenta(`},`));
      process.exit(1);
    })();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

enum Color {
  red = '\u001b[31m',
  green = '\u001b[32m',
  yellow = '\u001b[33m',
  blue = '\u001b[34m',
  magenta = '\u001b[35m',
  cyan = '\u001b[36m',
  white = '\u001b[37m',
}

const Colors = new Proxy(
  {},
  {
    get: (target, prop) => {
      if (prop in Color) {
        const _ = prop as keyof typeof Color;
        return (str: string) => Color[_] + str + '\u001b[0m';
      }

      return undefined;
    },
  },
) as { [key in keyof typeof Color]: (str: string) => string };

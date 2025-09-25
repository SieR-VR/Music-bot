import type { CommandData } from './command';

export interface Plugin<T, U> {
  (data: T & CommandData): Promise<U>;
}

export function makePlugin<T, U>(execute: (data: T & CommandData) => Promise<U>): Plugin<T, U> {
  return execute;
}

export function after<T, U, V>(left: Plugin<T, U>, right: Plugin<U, V>): Plugin<T, U & V> {
  return makePlugin(async (data) => {
    const res: U = await left(data);
    return { ...res, ...right({ ...data, ...res }) } as U & V;
  });
}

export type PluginsExecuted<Plugins extends Record<string, Plugin<any, any>>> = {
  [K in keyof Plugins]: Plugins[K] extends Plugin<infer _, infer U> ? U : never;
};

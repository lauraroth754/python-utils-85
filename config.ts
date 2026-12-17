export interface Config {
  port: number;
  host: string;
  debug: boolean;
}

const DEFAULTS: Config = {
  port: 8000,
  host: 'localhost',
  debug: false,
};

export function loadConfig(overrides: Partial<Config> = {}): Config {
  const env = {
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
    host: process.env.HOST,
    debug: process.env.DEBUG ? process.env.DEBUG === 'true' : undefined
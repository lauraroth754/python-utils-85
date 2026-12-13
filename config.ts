import { readFileSync } from 'fs';

interface Config {
  port: number;
  debug: boolean;
  timeout: number;
}

const defaults: Config = {
  port: 8080,
  debug: false,
  timeout: 30000,
};

export function loadConfig(path?: string): Config {
  if (!path) return defaults;

  try {
    const data = JSON.parse(readFileSync(path, 'utf-8'));
    return { ...defaults, ...data };
  } catch (error) {
    return defaults;
  }
}

export const config = loadConfig(process.env.CONFIG_PATH);
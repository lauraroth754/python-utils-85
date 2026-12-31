import { readFileSync } from 'fs';

interface Config {
  [key: string]: any;
}

export const loadConfig = <T extends Config>(path: string, defaults: T): T => {
  try {
    const data = readFileSync(path, 'utf8');
    const userConfig: Partial<T> = JSON.parse(data);
    return { ...defaults, ...userConfig };
  } catch (error) {
    return defaults;
  }
};

export const getEnv = (key: string, defaultValue: string): string => {
  return process.env[key] ?? defaultValue;
};

export const validateConfig = <T extends Config>(config: T, required: (keyof T)[]): void => {
  for (const key of required) {
    if (config[key] === undefined || config[key] === null) {
      throw new Error(`missing required config key: ${String(key)}`);
    }
  }
};
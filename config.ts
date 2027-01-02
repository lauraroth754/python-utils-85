import fs from 'fs';
import path from 'path';

export interface AppConfig {
  host: string;
  port: number;
  debug: boolean;
}

const defaults: AppConfig = {
  host: 'localhost',
  port: 8080,
  debug: false,
};

export function loadConfig(configPath: string = 'config.json'): AppConfig {
  try {
    if (!fs.existsSync(configPath)) {
      return defaults;
    }

    const raw = fs.readFileSync(path.resolve(configPath), 'utf-8');
    const userConfig = JSON.parse(raw);

    return { ...defaults, ...userConfig };
  } catch (error) {
    console.error('Configuration load failure:', error);
    return defaults;
  }
}

export const config = loadConfig();
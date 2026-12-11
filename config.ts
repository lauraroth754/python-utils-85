import { readFileSync } from 'fs';

export interface AppConfig {
  debug: boolean;
  timeout: number;
  host: string;
}

const DEFAULT_CONFIG: AppConfig = {
  debug: false,
  timeout: 3000,
  host: 'localhost',
};

export function loadConfig(path?: string): AppConfig {
  try {
    if (!path) return DEFAULT_CONFIG;
    const data = JSON.parse(readFileSync(path, 'utf-8'));
    return { ...DEFAULT_CONFIG, ...data };
  } catch (error) {
    return DEFAULT_CONFIG;
  }
}
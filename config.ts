export interface Config {
  host: string;
  port: number;
  env: 'development' | 'production' | 'test';
  retries: number;
  tags: string[];
}

const DEFAULT_CONFIG: Config = {
  host: '127.0.0.1',
  port: 8000,
  env: 'development',
  retries: 3,
  tags: ['core'],
};

export function loadConfig(options: Partial<Config> = {}): Config {
  const config = { ...DEFAULT_CONFIG, ...options };

  if (options.tags) {
    config.tags = Array.from(new Set([...DEFAULT_CONFIG.tags, ...options.tags]));
  }

  return config;
}

export const config = loadConfig({
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : undefined,
  env: (process.env.NODE_ENV as Config['env']) || 'development',
});
export interface AppConfig {
  maxRetries: number;
  timeout: number;
  endpoint: string;
}

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

export const validateConfig = (config: Partial<AppConfig>): AppConfig => {
  if (!config.endpoint || typeof config.endpoint !== 'string') {
    throw new ConfigError('Invalid or missing endpoint configuration');
  }

  return {
    maxRetries: config.maxRetries ?? 3,
    timeout: config.timeout ?? 5000,
    endpoint: config.endpoint,
  };
};

export const loadConfig = (env: Record<string, string | undefined>): AppConfig => {
  try {
    return validateConfig({
      endpoint: env.API_ENDPOINT,
      maxRetries: env.MAX_RETRIES ? parseInt(env.MAX_RETRIES, 10) : undefined,
      timeout: env.TIMEOUT ? parseInt(env.TIMEOUT, 10) : undefined,
    });
  } catch (err) {
    if (err instanceof ConfigError) {
      throw err;
    }
    throw new ConfigError('Unexpected failure during configuration parsing');
  }
};
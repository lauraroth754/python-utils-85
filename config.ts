export interface AppConfig {
  readonly env: 'development' | 'production' | 'testing';
  readonly retryAttempts: number;
  readonly timeoutMs: number;
}

export const defaultConfig: AppConfig = {
  env: 'development',
  retryAttempts: 3,
  timeoutMs: 5000,
};

/**
 * Merges partial config with defaults
 */
export function createConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    ...defaultConfig,
    ...overrides,
  };
}

/**
 * Validates environment settings
 */
export function isValidEnv(env: string): env is AppConfig['env'] {
  return ['development', 'production', 'testing'].includes(env);
}
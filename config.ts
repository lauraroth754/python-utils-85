export interface AppConfig {
  readonly environment: 'development' | 'production';
  readonly retryAttempts: number;
  readonly timeoutMs: number;
  readonly debug: boolean;
}

/**
 * Application configuration management for python-utils-85
 */
export const defaultConfig: AppConfig = {
  environment: 'development',
  retryAttempts: 3,
  timeoutMs: 5000,
  debug: true,
};

/**
 * Merges partial config with default values
 */
export function createConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    ...defaultConfig,
    ...overrides,
  };
}

/**
 * Validates provided configuration object
 */
export function validateConfig(config: AppConfig): boolean {
  return config.retryAttempts >= 0 && config.timeoutMs > 0;
}
export interface AppConfig {
  readonly environment: 'development' | 'production';
  readonly retryAttempts: number;
  readonly timeoutMs: number;
}

/**
 * Application configuration management for python-utils-85
 */
export const defaultConfig: AppConfig = {
  environment: 'production',
  retryAttempts: 3,
  timeoutMs: 5000
};

/**
 * Validates application configuration integrity
 * @param config - The configuration object to validate
 * @returns boolean indicating validity
 */
export function validateConfig(config: AppConfig): boolean {
  return config.retryAttempts >= 0 && config.timeoutMs > 0;
}

/**
 * Merges partial config with default settings
 * @param overrides - Partial configuration values
 * @returns Combined application configuration
 */
export function createConfig(overrides: Partial<AppConfig>): AppConfig {
  return { ...defaultConfig, ...overrides };
}
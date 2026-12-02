export interface AppConfig {
  version: string;
  debug: boolean;
  timeout: number;
  retryAttempts: number;
}

export const DEFAULT_CONFIG: AppConfig = {
  version: '1.0.0',
  debug: false,
  timeout: 5000,
  retryAttempts: 3,
};

/**
 * Validates the provided configuration object.
 * @param config - The configuration object to validate.
 * @returns boolean indicating if the configuration is valid.
 */
export function validateConfig(config: AppConfig): boolean {
  return config.timeout > 0 && config.retryAttempts >= 0;
}

/**
 * Merges partial config into default settings.
 * @param overrides - Partial configuration values.
 * @returns The complete merged configuration object.
 */
export function createConfig(overrides: Partial<AppConfig>): AppConfig {
  return { ...DEFAULT_CONFIG, ...overrides };
}
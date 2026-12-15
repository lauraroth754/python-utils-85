export interface AppConfig {
  version: string;
  debug: boolean;
  timeout: number;
  retryAttempts: number;
}

export const DEFAULT_CONFIG: AppConfig = {
  version: "1.0.0",
  debug: false,
  timeout: 5000,
  retryAttempts: 3,
};

/**
 * Merges user configuration with defaults.
 */
export function createConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    ...DEFAULT_CONFIG,
    ...overrides,
  };
}

/**
 * Validates timeout settings range.
 */
export function validateTimeout(timeout: number): boolean {
  return timeout >= 0 && timeout <= 60000;
}
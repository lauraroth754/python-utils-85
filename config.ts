export interface AppConfig {
  readonly environment: 'development' | 'production';
  readonly maxRetries: number;
  readonly timeoutMs: number;
}

export const defaultConfig: AppConfig = {
  environment: 'production',
  maxRetries: 3,
  timeoutMs: 5000,
};

/**
 * Validates the provided configuration object.
 * @param config - The application configuration to validate.
 * @returns True if valid, otherwise throws an error.
 */
export function validateConfig(config: AppConfig): boolean {
  if (config.maxRetries < 0) {
    throw new Error('maxRetries must be a non-negative integer');
  }
  if (config.timeoutMs < 0) {
    throw new Error('timeoutMs must be a non-negative integer');
  }
  return true;
}
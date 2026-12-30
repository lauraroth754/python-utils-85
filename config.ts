export interface ConfigOptions {
  readonly path: string;
  readonly encoding?: string;
  readonly strict?: boolean;
}

export class ConfigError extends Error {
  constructor(message: string, public readonly code: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

export function validateConfig(options: unknown): asserts options is ConfigOptions {
  if (!options || typeof options !== 'object') {
    throw new ConfigError('Configuration must be a valid object', 'INVALID_CONFIG_TYPE');
  }
  
  const opts = options as Record<string, unknown>;
  if (typeof opts.path !== 'string' || opts.path.trim().length === 0) {
    throw new ConfigError('Configuration path must be a non-empty string', 'INVALID_PATH');
  }
  
  if (opts.encoding !== undefined && typeof opts.encoding !== 'string') {
    throw new ConfigError('Configuration encoding must be a string', 'INVALID_ENCODING');
  }
  
  if (opts.strict !== undefined && typeof opts.strict !== 'boolean') {
    throw new ConfigError('Configuration strict flag must be a boolean', 'INVALID_STRICT');
  }
}

export function loadConfig(raw: unknown): ConfigOptions {
  try {
    validateConfig(raw);
    return {
      path: raw.path.trim(),
      encoding: raw.encoding ?? 'utf-8',
      strict: raw.strict ?? true
    };
  } catch (error) {
    if (error instanceof ConfigError) {
      throw error;
    }
    throw new ConfigError('Unexpected error during configuration loading', 'UNKNOWN_ERROR');
  }
}
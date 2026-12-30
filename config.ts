export interface ConfigOptions {
  debug?: boolean;
  timeout?: number;
  retries?: number;
  encoding?: string;
}

export interface ResolvedConfig {
  debug: boolean;
  timeout: number;
  retries: number;
  encoding: string;
}

const DEFAULT_CONFIG: ResolvedConfig = {
  debug: false,
  timeout: 5000,
  retries: 3,
  encoding: "utf-8",
};

export function loadConfig(options: ConfigOptions = {}): ResolvedConfig {
  return {
    debug: options.debug ?? DEFAULT_CONFIG.debug,
    timeout: options.timeout ?? DEFAULT_CONFIG.timeout,
    retries: options.retries ?? DEFAULT_CONFIG.retries,
    encoding: options.encoding ?? DEFAULT_CONFIG.encoding,
  };
}

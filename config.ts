export interface ConfigOptions {
  readonly [key: string]: unknown;
}

export interface LoadConfigOptions<T extends ConfigOptions> {
  readonly defaults: T;
  readonly overrides?: Partial<T>;
}

export function loadConfig<T extends ConfigOptions>(options: LoadConfigOptions<T>): T {
  const result: Record<string, unknown> = { ...options.defaults };

  if (options.overrides) {
    for (const [key, value] of Object.entries(options.overrides)) {
      if (value !== undefined) {
        result[key] = value;
      }
    }
  }

  return result as T;
}

export function mergeConfig<T extends ConfigOptions>(base: T, extension: Partial<T>): T {
  return loadConfig({ defaults: base, overrides: extension });
}

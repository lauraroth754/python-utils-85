export interface AppConfig {
  version: string;
  timeout: number;
  retryLimit: number;
  environment: 'development' | 'production';
}

export const DEFAULT_CONFIG: AppConfig = {
  version: '1.0.0',
  timeout: 5000,
  retryLimit: 3,
  environment: 'development',
};

export class ConfigManager {
  private static config: AppConfig = { ...DEFAULT_CONFIG };

  static get<K extends keyof AppConfig>(key: K): AppConfig[K] {
    return this.config[key];
  }

  static set<K extends keyof AppConfig>(key: K, value: AppConfig[K]): void {
    this.config[key] = value;
  }

  static update(newConfig: Partial<AppConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  static reset(): void {
    this.config = { ...DEFAULT_CONFIG };
  }
}
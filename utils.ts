export type CacheEntry<T> = {
  value: T;
  timestamp: number;
};

export class Memoizer {
  private cache = new Map<string, CacheEntry<any>>();
  private readonly ttl: number;

  constructor(ttlMs: number = 300000) {
    this.ttl = ttlMs;
  }

  public get<T>(key: string, producer: () => T): T {
    const now = Date.now();
    const entry = this.cache.get(key);

    if (entry && now - entry.timestamp < this.ttl) {
      return entry.value as T;
    }

    const value = producer();
    this.cache.set(key, { value, timestamp: now });
    return value;
  }

  public clear(): void {
    this.cache.clear();
  }
}

export const memoize = <T>(fn: (...args: any[]) => T) => {
  const cache = new Map<string, T>();
  return (...args: any[]): T => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};
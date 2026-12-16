export type Processor<T> = (item: T) => T;

export class MemoizedExecutor {
  private cache = new Map<string, any>();

  public execute<T, R>(key: string, fn: (args: T) => R, args: T): R {
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }
    const result = fn(args);
    this.cache.set(key, result);
    return result;
  }

  public clear(): void {
    this.cache.clear();
  }
}

export const batchProcess = <T>(items: T[], batchSize: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    result.push(items.slice(i, i + batchSize));
  }
  return result;
};

export const debounce = <T extends (...args: any[]) => void>(fn: T, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};
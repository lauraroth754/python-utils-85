export type Processor<T> = (item: T) => T;

export class Memoizer {
  private cache = new Map<string, any>();

  memoize<T, R>(fn: (arg: T) => R, keyFn: (arg: T) => string): (arg: T) => R {
    return (arg: T): R => {
      const key = keyFn(arg);
      if (this.cache.has(key)) {
        return this.cache.get(key);
      }
      const result = fn(arg);
      this.cache.set(key, result);
      return result;
    };
  }
}

export function batchProcess<T>(items: T[], chunkSize: number): T[][] {
  const batches: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    batches.push(items.slice(i, i + chunkSize));
  }
  return batches;
}

export const debounce = <F extends (...args: any[]) => void>(fn: F, delay: number) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
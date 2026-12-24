const memoizedResults = new Map<string, any>();

export const computeOptimized = <T, R>(fn: (args: T) => R, key: string) => {
  return (args: T): R => {
    if (memoizedResults.has(key)) {
      return memoizedResults.get(key);
    }
    const result = fn(args);
    memoizedResults.set(key, result);
    return result;
  };
};

export const batchProcess = <T>(items: T[], chunkSize: number = 100): T[][] => {
  const batches: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    batches.push(items.slice(i, i + chunkSize));
  }
  return batches;
};

export const clearCache = (): void => {
  memoizedResults.clear();
};

export const debounce = <F extends (...args: any[]) => any>(func: F, wait: number) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>): void => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
export const chunk = <T>(arr: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

export const debounce = <F extends (...args: any[]) => void>(
  func: F, delay: number
) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const groupBy = <T, K extends PropertyKey>(
  arr: T[],
  keySelector: (item: T) => K
): Record<K, T[]> =>
  arr.reduce((acc, item) => {
    const key = keySelector(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {} as Record<K, T[]>);

export const isObject = (item: unknown): item is Record<string, any> =>
  item !== null && typeof item === 'object' && !Array.isArray(item);
export type Primitive = string | number | boolean | null | undefined;

export type NestedArray<T> = Array<T | NestedArray<T>>;

export function ensureArray<T>(value: T | T[] | NestedArray<T>): T[] {
  if (value === null || value === undefined) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.reduce<T[]>((acc, item) => {
      if (Array.isArray(item)) {
        return acc.concat(ensureArray(item as T | T[] | NestedArray<T>));
      }
      if (item !== null && item !== undefined) {
        acc.push(item as T);
      }
      return acc;
    }, []);
  }
  return [value as T];
}

export function compactObject<T extends Record<string, any>>(obj: T): Partial<T> {
  const result: Partial<T> = {};
  for (const key of Object.keys(obj) as Array<keyof T>) {
    const value = obj[key];
    if (value !== null && value !== undefined && value !== '') {
      result[key] = value;
    }
  }
  return result;
}

export function chunk<T>(array: T[], size: number): T[][] {
  if (size <= 0) {
    throw new Error('Chunk size must be greater than zero');
  }
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

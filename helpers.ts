export type DataMap = Record<string, unknown>;

export const normalizeKeys = <T extends DataMap>(data: T): Record<string, unknown> => {
  return Object.entries(data).reduce((acc, [key, value]) => {
    const normalizedKey = key.toLowerCase().replace(/[^a-z0-9]/g, '_');
    acc[normalizedKey] = value;
    return acc;
  }, {} as Record<string, unknown>);
};

export const chunkArray = <T>(array: T[], size: number): T[][] => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );
};

export const pick = <T extends DataMap, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
  return keys.reduce((acc, key) => {
    if (key in obj) {
      acc[key] = obj[key];
    }
    return acc;
  }, {} as Pick<T, K>);
};

export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value as object).length === 0;
  return value === '';
};
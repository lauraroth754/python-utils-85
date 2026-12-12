export type JsonValue = string | number | boolean | null | { [key: string]: JsonValue } | JsonValue[];

export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const chunkArray = <T>(array: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );

export const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj));

export const isEmpty = (val: unknown): boolean =>
  val === null ||
  val === undefined ||
  (typeof val === 'string' && val.trim() === '') ||
  (Array.isArray(val) && val.length === 0) ||
  (typeof val === 'object' && Object.keys(val as object).length === 0);

export const slugify = (str: string): string =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
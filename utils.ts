export interface DataChunk {
  id: string;
  payload: Record<string, unknown>;
  timestamp: number;
}

export const sanitize = (input: string): string => {
  return input.trim().replace(/[^a-zA-Z0-9_-]/g, '');
};

export const batchProcess = <T>(items: T[], size: number): T[][] => {
  const batches: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    batches.push(items.slice(i, i + size));
  }
  return batches;
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15);
};

export const validateConfig = (config: Record<string, unknown>): boolean => {
  return Object.values(config).every((val) => val !== undefined && val !== null);
};

export const formatTimestamp = (date: Date): string => {
  return date.toISOString();
};

export const mergeMetadata = (
  base: Record<string, unknown>,
  patch: Record<string, unknown>
): Record<string, unknown> => {
  return { ...base, ...patch };
};

export const filterEmpty = <T>(arr: (T | null | undefined)[]): T[] => {
  return arr.filter((item): item is T => item != null);
};
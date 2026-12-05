export interface TaskResult<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

/**
 * Executes a function and captures errors into a standard Result interface
 */
export function safeExecute<T>(fn: () => T): TaskResult<T> {
  try {
    return { success: true, data: fn(), error: null };
  } catch (err) {
    return { success: false, data: null, error: String(err) };
  }
}

/**
 * Partitions an array into two arrays based on a predicate function
 */
export function partition<T>(items: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const truthy: T[] = [];
  const falsy: T[] = [];

  for (const item of items) {
    if (predicate(item)) {
      truthy.push(item);
    } else {
      falsy.push(item);
    }
  }

  return [truthy, falsy];
}

/**
 * Normalizes string input to a standard slug format
 */
export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}
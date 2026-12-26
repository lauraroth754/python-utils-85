export interface ProcessResult {
  status: number;
  output: string;
  error: string | null;
}

/**
 * Formats a python-style dictionary string to a JSON object
 */
export const parsePythonDict = (input: string): Record<string, unknown> => {
  const formatted = input.replace(/'/g, '"');
  return JSON.parse(formatted) as Record<string, unknown>;
};

/**
 * Normalizes path strings to be cross-platform compatible
 */
export const normalizePath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(/\/+/g, '/');
};

/**
 * Safely executes a mapping function over nullable items
 */
export const mapOrNull = <T, U>(
  item: T | null | undefined,
  mapper: (val: T) => U
): U | null => {
  return item !== null && item !== undefined ? mapper(item) : null;
};

/**
 * Validates that a string matches common python identifier patterns
 */
export const isValidIdentifier = (name: string): boolean => {
  return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name);
};
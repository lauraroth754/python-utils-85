export class PythonUtilsError extends Error {
  constructor(public message: string, public code?: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

export const safeExecute = <T>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch (error) {
    return fallback;
  }
};

export const validateInput = (input: unknown): void => {
  if (input === null || input === undefined) {
    throw new PythonUtilsError('Input cannot be null or undefined', 'ERR_NULL_INPUT');
  }
};

export const retryOperation = async <T>(
  fn: () => Promise<T>,
  retries: number = 3
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    return await retryOperation(fn, retries - 1);
  }
};
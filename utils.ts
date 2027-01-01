export class PythonUtilsError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

export const safeParse = <T>(data: unknown, fallback: T): T => {
  try {
    if (data === null || data === undefined) {
      throw new PythonUtilsError('null or undefined data', 'ERR_NULL_DATA');
    }
    return data as T;
  } catch (error) {
    return fallback;
  }
};

export const validateExecution = (exitCode: number | null): void => {
  if (exitCode === null) {
    throw new PythonUtilsError('process failed to start', 'ERR_PROC_INIT');
  }
  if (exitCode !== 0) {
    throw new PythonUtilsError(`execution failed with code ${exitCode}`, 'ERR_PROC_EXIT');
  }
};

export const formatPath = (path: string): string => {
  if (typeof path !== 'string' || path.trim() === '') {
    throw new PythonUtilsError('invalid path format', 'ERR_INVALID_PATH');
  }
  return path.replace(/\\/g, '/');
};
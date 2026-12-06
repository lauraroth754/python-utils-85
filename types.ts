export class PythonUtilsError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonUtilsError';
  }
}

export type Result<T> = { success: true; data: T } | { success: false; error: PythonUtilsError };

export const handleExecution = <T>(fn: () => T): Result<T> => {
  try {
    return { success: true, data: fn() };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown execution error';
    return {
      success: false,
      error: new PythonUtilsError(message, 'EXECUTION_FAILURE'),
    };
  }
};

export const validateInput = (input: unknown): Result<string> => {
  if (input === null || input === undefined) {
    return { success: false, error: new PythonUtilsError('Input is null or undefined', 'INVALID_INPUT') };
  }
  if (typeof input !== 'string') {
    return { success: false, error: new PythonUtilsError('Input must be a string', 'INVALID_TYPE') };
  }
  return { success: true, data: input };
};
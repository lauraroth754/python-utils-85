export class PythonServiceError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'PythonServiceError';
  }
}

export const executePythonScript = async (script: string, args: string[]): Promise<string> => {
  if (!script || script.trim().length === 0) {
    throw new PythonServiceError('invalid script provided', 'INVALID_SCRIPT');
  }

  try {
    const response = await fetch('/api/execute', {
      method: 'POST',
      body: JSON.stringify({ script, args }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new PythonServiceError('execution failed', 'EXECUTION_FAILURE');
    }

    const data = await response.json();
    if (data.error) {
      throw new PythonServiceError(data.error, 'PYTHON_RUNTIME_ERROR');
    }

    return data.result;
  } catch (err) {
    if (err instanceof PythonServiceError) throw err;
    throw new PythonServiceError('network connectivity issue', 'NETWORK_FAILURE');
  }
};
export class PythonProcessError extends Error {
  constructor(public code: number, message: string) {
    super(message);
    this.name = 'PythonProcessError';
  }
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export const runPythonScript = async (scriptPath: string, args: string[]): Promise<ExecutionResult> => {
  if (!scriptPath) {
    throw new Error('Script path is required');
  }

  try {
    const response = await fetch('/api/python/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scriptPath, args })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new PythonProcessError(response.status, errorData.message || 'Execution failed');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Network or connectivity issue occurred');
    }
    throw error;
  }
};
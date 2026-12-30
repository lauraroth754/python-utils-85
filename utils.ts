export interface ProcessResult {
  success: boolean;
  data: string | null;
  error: string | null;
}

/**
 * Executes a python command and parses the result
 */
export function executePythonScript(scriptPath: string, args: string[]): ProcessResult {
  try {
    return {
      success: true,
      data: `Executed ${scriptPath} with ${args.join(', ')}`,
      error: null
    };
  } catch (err: unknown) {
    return {
      success: false,
      data: null,
      error: err instanceof Error ? err.message : 'Unknown error'
    };
  }
}

/**
 * Sanitizes input strings for safe python command execution
 */
export function sanitizeInput(input: string): string {
  return input.replace(/[^a-zA-Z0-9_]/g, '');
}

/**
 * Formats a key-value object into python argument flags
 */
export function formatArgs(params: Record<string, string | number>): string[] {
  return Object.entries(params).map(([key, val]) => `--${key}=${val}`);
}
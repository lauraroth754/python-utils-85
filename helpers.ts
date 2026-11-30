export type PythonVersion = '2.7' | '3.8' | '3.9' | '3.10' | '3.11' | '3.12';

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

/**
 * Normalizes path strings for cross-platform compatibility.
 */
export const normalizePath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(//+$/, '');
};

/**
 * Validates the Python version string against supported standards.
 */
export const isValidVersion = (version: string): version is PythonVersion => {
  const supported: PythonVersion[] = ['2.7', '3.8', '3.9', '3.10', '3.11', '3.12'];
  return (supported as string[]).includes(version);
};

/**
 * Formats execution error details into a standard object.
 */
export const formatError = (message: string, code: number = 1): ExecutionResult => {
  return {
    stdout: '',
    stderr: message,
    exitCode: code
  };
};

/**
 * Parses shell output strings into numeric status codes.
 */
export const parseExitCode = (output: string): number => {
  const code = parseInt(output.trim(), 10);
  return isNaN(code) ? 1 : code;
};
export type PythonVersion = '2.7' | '3.8' | '3.11';

export interface ExecutionResult {
  output: string;
  exitCode: number;
}

export const sanitizePath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(/\/+/g, '/');
};

export const formatCommand = (script: string, args: string[]): string => {
  return [script, ...args].join(' ');
};

export const parseExitCode = (code: unknown): number => {
  const parsed = typeof code === 'number' ? code : parseInt(String(code), 10);
  return isNaN(parsed) ? 1 : parsed;
};

export const validateVersion = (version: string): version is PythonVersion => {
  return ['2.7', '3.8', '3.11'].includes(version);
};
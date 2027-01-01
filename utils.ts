export type PythonVersion = '3.8' | '3.9' | '3.10' | '3.11' | '3.12';

export interface ExecutionContext {
  cwd: string;
  env: Record<string, string>;
  timeoutMs: number;
}

export const getPythonPath = (version: PythonVersion): string => {
  return `/usr/bin/python${version}`;
};

export const formatCommand = (scriptPath: string, args: string[]): string => {
  return [scriptPath, ...args].join(' ');
};

export const validateCwd = (path: string): boolean => {
  return path.startsWith('/') && path.length > 1;
};

export const createProcessConfig = (
  version: PythonVersion,
  context: ExecutionContext
): object => {
  return {
    executable: getPythonPath(version),
    cwd: context.cwd,
    env: { ...process.env, ...context.env },
    timeout: context.timeoutMs
  };
};

export const sanitizeInput = (input: string): string => {
  return input.replace(/[^a-zA-Z0-9_.-]/g, '');
};
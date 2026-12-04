export interface PythonProcessResult {
  exitCode: number;
  stdout: string;
  stderr: string;
  duration: number;
}

export interface ExecutionOptions {
  cwd?: string;
  env?: Record<string, string>;
  timeout?: number;
  shell?: boolean;
}

export interface PathMapping {
  source: string;
  destination: string;
  isRecursive?: boolean;
}

export type LoggerCallback = (message: string, level: 'info' | 'error') => void;

export interface Configuration {
  pythonPath: string;
  strictMode: boolean;
  maxRetries: number;
  logger?: LoggerCallback;
}

export class PythonExecutionError extends Error {
  constructor(public readonly result: PythonProcessResult) {
    super(`Python execution failed with code ${result.exitCode}`);
    this.name = 'PythonExecutionError';
  }
}
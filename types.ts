export interface PythonProcessConfig {
  executablePath: string;
  workingDirectory: string;
  timeoutMs: number;
  env?: Record<string, string>;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  durationMs: number;
}

export interface UtilityOptions {
  strictMode: boolean;
  captureOutput: boolean;
  maxBuffer: number;
}

export type ProcessStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface PythonTask {
  id: string;
  script: string;
  args: string[];
  status: ProcessStatus;
}

export const DEFAULT_CONFIG: PythonProcessConfig = {
  executablePath: '/usr/bin/python3',
  workingDirectory: process.cwd(),
  timeoutMs: 30000
};

export type Logger = (message: string, level: 'info' | 'error') => void;
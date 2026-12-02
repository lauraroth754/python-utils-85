export interface ProcessResult {
  stdout: string;
  stderr: string;
  code: number | null;
}

export const executeCommand = async (cmd: string, args: string[]): Promise<ProcessResult> => {
  const { spawn } = await import('node:child_process');
  return new Promise((resolve) => {
    const process = spawn(cmd, args);
    let stdout = '';
    let stderr = '';

    process.stdout.on('data', (data) => { stdout += data; });
    process.stderr.on('data', (data) => { stderr += data; });
    process.on('close', (code) => resolve({ stdout, stderr, code }));
  });
};

export const formatPath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(//+$/, '');
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const validatePythonVersion = (version: string): boolean => {
  const pattern = /^\d+\.\d+\.\d+$/;
  return pattern.test(version);
};
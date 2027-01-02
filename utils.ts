export interface PythonProcessResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export const executePythonCommand = async (command: string, args: string[]): Promise<PythonProcessResult> => {
  const { spawn } = await import('child_process');
  return new Promise((resolve, reject) => {
    const process = spawn(command, args);
    let stdout = '';
    let stderr = '';

    process.stdout.on('data', (data) => { stdout += data; });
    process.stderr.on('data', (data) => { stderr += data; });

    process.on('close', (code) => {
      resolve({ stdout: stdout.trim(), stderr: stderr.trim(), exitCode: code ?? 0 });
    });

    process.on('error', (err) => reject(err));
  });
};

export const sanitizePythonInput = (input: string): string => {
  return input.replace(/['"\\]/g, '\\$&');
};

export const formatVersion = (version: string[]): string => {
  return version.filter(Boolean).join('.');
};
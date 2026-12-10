export type PythonVersion = '2.7' | '3.8' | '3.11';

export interface ExecutionResult {
  output: string;
  exitCode: number;
}

export const sanitizePath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(//+$/, '');
};

export const formatCommand = (script: string, args: string[]): string => {
  return `python ${script} ${args.join(' ')}`.trim();
};

export const validateVersion = (version: string): version is PythonVersion => {
  return ['2.7', '3.8', '3.11'].includes(version);
};

export const parseOutput = (raw: string): ExecutionResult => {
  const lines = raw.split('\n');
  return {
    output: lines.slice(0, -1).join('\n'),
    exitCode: parseInt(lines[lines.length - 1] || '0', 10),
  };
};
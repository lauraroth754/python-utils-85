export interface ProcessResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
}

export const executeCommand = async (cmd: string, args: string[]): Promise<ProcessResult> => {
  const process = Bun.spawn([cmd, ...args]);
  const stdout = await new Response(process.stdout).text();
  const stderr = await new Response(process.stderr).text();
  const exitCode = await process.exited;

  return { stdout, stderr, exitCode };
};

export const sanitizePath = (input: string): string => {
  return input.trim().replace(/[^a-zA-Z0-9-_/.]/g, '');
};

export const formatTimestamp = (date: Date): string => {
  return date.toISOString().replace(/T/, ' ').replace(/\..+/, '');
};

export const chunkArray = <T>(array: T[], size: number): T[][] => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );
};
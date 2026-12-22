export interface ProcessResult {
  success: boolean;
  data: any;
  error?: string;
}

export const executeTask = async (command: string): Promise<ProcessResult> => {
  try {
    const response = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command }),
    });
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const data = await response.json();
    return { success: true, data };
  } catch (err: any) {
    return { success: false, data: null, error: err.message };
  }
};

export const batchProcess = async (commands: string[]): Promise<ProcessResult[]> => {
  return Promise.all(commands.map(executeTask));
};

export const cleanUpResources = (resourceIds: string[]): void => {
  resourceIds.forEach((id) => console.debug(`Cleanup operation for ${id}`));
};
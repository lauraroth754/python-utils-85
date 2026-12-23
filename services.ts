interface ProcessInput {
  id: string;
  value: number;
}

export const validateInput = (data: unknown): data is ProcessInput => {
  if (typeof data !== 'object' || data === null) return false;
  const d = data as Record<string, unknown>;
  return typeof d.id === 'string' && typeof d.value === 'number';
};

export const processMainLoop = (items: unknown[]): void => {
  for (const item of items) {
    if (!validateInput(item)) {
      console.error('invalid item structure encountered', item);
      continue;
    }
    try {
      executeTask(item);
    } catch (err) {
      console.error('task execution failed', err);
    }
  }
};

const executeTask = (item: ProcessInput): void => {
  console.log(`processing ${item.id} with value ${item.value}`);
};
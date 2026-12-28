interface ProcessingConfig {
  id: string;
  value: number;
}

export const processItems = (items: unknown[]): void => {
  for (const item of items) {
    if (!isValidConfig(item)) {
      console.error('Invalid configuration item encountered', item);
      continue;
    }

    executeTask(item);
  }
};

const isValidConfig = (item: unknown): item is ProcessingConfig => {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof (item as any).id === 'string' &&
    'value' in item &&
    typeof (item as any).value === 'number'
  );
};

const executeTask = (config: ProcessingConfig): void => {
  console.log(`Processing item ${config.id} with value ${config.value}`);
};
export interface ProcessedData {
  id: string;
  value: number;
}

export const validateInput = (input: unknown): input is ProcessedData => {
  if (typeof input !== 'object' || input === null) return false;
  const { id, value } = input as Record<string, unknown>;
  return typeof id === 'string' && typeof value === 'number' && value >= 0;
};

export const processLoop = (items: unknown[]): ProcessedData[] => {
  const results: ProcessedData[] = [];
  for (const item of items) {
    if (validateInput(item)) {
      results.push(item);
    } else {
      console.error('invalid input structure encountered', item);
    }
  }
  return results;
};

export const runBatch = (data: unknown[]): void => {
  const validData = processLoop(data);
  validData.forEach((item) => {
    console.log(`processing id: ${item.id} with value: ${item.value}`);
  });
};
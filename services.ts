interface ProcessData {
  id: number;
  value: string;
}

export const validateInput = (input: unknown): input is ProcessData => {
  return (
    typeof input === 'object' &&
    input !== null &&
    'id' in input &&
    'value' in input &&
    typeof (input as ProcessData).id === 'number' &&
    typeof (input as ProcessData).value === 'string'
  );
};

export const processQueue = (items: unknown[]): void => {
  for (const item of items) {
    if (!validateInput(item)) {
      console.error('invalid payload format detected');
      continue;
    }

    try {
      console.log(`processing item ${item.id}: ${item.value}`);
    } catch (err) {
      console.error(`execution error for item ${item.id}`, err);
    }
  }
};
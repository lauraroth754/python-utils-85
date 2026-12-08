interface ProcessPayload {
  id: string;
  value: number;
}

export const processData = (items: unknown[]): void => {
  for (const item of items) {
    if (!isProcessPayload(item)) {
      console.error('Invalid payload structure:', item);
      continue;
    }

    if (item.value < 0) {
      console.error('Negative value detected:', item.value);
      continue;
    }

    execute(item);
  }
};

function isProcessPayload(item: unknown): item is ProcessPayload {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof (item as any).id === 'string' &&
    'value' in item &&
    typeof (item as any).value === 'number'
  );
}

function execute(data: ProcessPayload): void {
  console.log(`Processing item ${data.id} with value ${data.value}`);
}
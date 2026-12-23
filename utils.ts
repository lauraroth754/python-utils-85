export interface ProcessingInput {
  id: string;
  value: number;
  metadata?: Record<string, unknown>;
}

export function validateInput(input: unknown): input is ProcessingInput {
  if (typeof input !== 'object' || input === null) {
    return false;
  }
  
  const { id, value } = input as Record<string, unknown>;
  
  if (typeof id !== 'string' || id.trim() === '') {
    return false;
  }
  
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return false;
  }
  
  return true;
}

export function processLoop(items: unknown[]): ProcessingInput[] {
  const validItems: ProcessingInput[] = [];
  
  for (const item of items) {
    if (validateInput(item)) {
      validItems.push(item);
    }
  }
  
  return validItems;
}

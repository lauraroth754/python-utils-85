export interface ProcessingConfig {
  maxRetries: number;
  timeoutMs: number;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function validateInput(input: unknown): asserts input is Record<string, any> {
  if (typeof input !== 'object' || input === null) {
    throw new ValidationError('Input must be a valid object');
  }
  if (!('id' in input) || typeof (input as any).id !== 'string') {
    throw new ValidationError('Input missing required string property: id');
  }
}

export function processLoop(items: unknown[], config: ProcessingConfig): void {
  for (const item of items) {
    try {
      validateInput(item);
      console.log(`Processing item: ${(item as { id: string }).id}`);
    } catch (err) {
      if (err instanceof ValidationError) {
        console.error(`Skipping invalid item: ${err.message}`);
        continue;
      }
      throw err;
    }
  }
}
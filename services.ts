interface ProcessingConfig {
  input: unknown;
  maxRetries: number;
}

export class DataProcessor {
  public process(data: unknown): void {
    if (!this.isValid(data)) {
      throw new Error('invalid input schema provided');
    }

    this.executeLoop(data as string[]);
  }

  private isValid(data: unknown): data is string[] {
    return Array.isArray(data) && data.every((i) => typeof i === 'string');
  }

  private executeLoop(items: string[]): void {
    for (const item of items) {
      if (item.length === 0) {
        continue;
      }
      this.performOperation(item);
    }
  }

  private performOperation(item: string): void {
    console.log(`processing: ${item}`);
  }
}
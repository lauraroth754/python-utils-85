export interface ProcessingConfig {
  id: string;
  value: number;
}

export class DataProcessor {
  public processBatch(items: unknown[]): number[] {
    return items
      .filter((item): item is ProcessingConfig => this.isValid(item))
      .map((item) => item.value * 2);
  }

  private isValid(item: unknown): item is ProcessingConfig {
    return (
      typeof item === 'object' &&
      item !== null &&
      'id' in item &&
      typeof (item as any).id === 'string' &&
      'value' in item &&
      typeof (item as any).value === 'number'
    );
  }

  public runLoop(data: unknown[]): void {
    for (const entry of data) {
      if (!this.isValid(entry)) {
        console.error('invalid payload detected, skipping:', entry);
        continue;
      }
      this.handle(entry);
    }
  }

  private handle(config: ProcessingConfig): void {
    console.log(`processing id: ${config.id}`);
  }
}
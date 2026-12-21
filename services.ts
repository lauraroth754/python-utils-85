export interface RetryConfig {
  retries: number;
  delayMs: number;
  backoffFactor: number;
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  config: RetryConfig = { retries: 3, delayMs: 1000, backoffFactor: 2 }
): Promise<T> {
  let attempt = 0;
  let currentDelay = config.delayMs;

  while (true) {
    try {
      return await operation();
    } catch (error) {
      attempt++;
      if (attempt >= config.retries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= config.backoffFactor;
    }
  }
}

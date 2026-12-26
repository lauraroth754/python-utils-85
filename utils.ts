export interface RetryOptions {
  maxRetries: number;
  delayMs: number;
}

export const withRetry = async <T>(
  operation: () => Promise<T>,
  options: RetryOptions = { maxRetries: 3, delayMs: 1000 }
): Promise<T> => {
  let lastError: Error;
  for (let i = 0; i <= options.maxRetries; i++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      if (i === options.maxRetries) break;
      await new Promise((resolve) => setTimeout(resolve, options.delayMs));
    }
  }
  throw lastError!;
};
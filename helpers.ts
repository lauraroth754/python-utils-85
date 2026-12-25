export interface RetryOptions {
  maxRetries: number;
  delayMs: number;
}

export const withRetry = async <T>(
  operation: () => Promise<T>,
  options: RetryOptions = { maxRetries: 3, delayMs: 1000 }
): Promise<T> => {
  let lastError: Error | unknown;

  for (let attempt = 0; attempt <= options.maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt < options.maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, options.delayMs));
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
};
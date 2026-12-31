export interface RetryOptions {
  maxRetries: number;
  delayMs: number;
}

export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = { maxRetries: 3, delayMs: 1000 }
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= options.maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt === options.maxRetries) break;
      await new Promise((resolve) => setTimeout(resolve, options.delayMs));
    }
  }

  throw lastError;
}

export async function fetchWithRetry<T>(url: string, options?: RetryOptions): Promise<T> {
  return withRetry(async () => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json() as Promise<T>;
  }, options);
}
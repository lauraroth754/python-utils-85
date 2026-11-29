export async function retry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    await new Promise((resolve) => setTimeout(resolve, delay));
    return retry(fn, retries - 1, delay * 2);
  }
}

export interface NetworkConfig {
  retries: number;
  timeout: number;
}

export async function fetchWithRetry<T>(
  url: string,
  config: NetworkConfig = { retries: 3, timeout: 5000 }
): Promise<T> {
  return retry(async () => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), config.timeout);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(id);
    }
  }, config.retries);
}
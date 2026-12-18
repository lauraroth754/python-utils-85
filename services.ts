export interface ServiceResponse<T> {
  data: T | null;
  error: string | null;
  timestamp: number;
}

export interface FetchOptions {
  timeout?: number;
  retries?: number;
}

/**
 * executes api requests with configured options
 */
export async function request<T>(url: string, options: FetchOptions = {}): Promise<ServiceResponse<T>> {
  const { timeout = 5000, retries = 0 } = options;

  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(id);

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const data: T = await response.json();
    return { data, error: null, timestamp: Date.now() };
  } catch (err: unknown) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'unknown error',
      timestamp: Date.now(),
    };
  }
}

/**
 * formats service data for logging
 */
export function formatResponse(data: any): string {
  return JSON.stringify({ payload: data, status: 'processed' });
}
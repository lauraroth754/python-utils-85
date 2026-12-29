export interface ServiceConfig {
    endpoint: string;
    timeout: number;
    retries: number;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
    ok: boolean;
}

/**
 * Fetches data from a remote endpoint with configuration options.
 */
export async function fetchServiceData<T>(config: ServiceConfig, path: string): Promise<ApiResponse<T>> {
    const url = `${config.endpoint}/${path}`;
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), config.timeout);

    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(id);
        
        const data = await response.json() as T;
        return {
            data,
            status: response.status,
            ok: response.ok
        };
    } catch (error) {
        clearTimeout(id);
        throw new Error(`Failed to fetch from ${url}: ${(error as Error).message}`);
    }
}

/**
 * Validates service configuration parameters.
 */
export function validateConfig(config: ServiceConfig): boolean {
    if (!config.endpoint || config.endpoint.length === 0) {
        return false;
    }
    if (config.timeout <= 0 || config.retries < 0) {
        return false;
    }
    return true;
}
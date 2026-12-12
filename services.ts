export interface ServiceConfig {
    endpoint: string;
    timeout?: number;
    retries?: number;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
    success: boolean;
}

/**
 * Fetches data from a remote endpoint with configuration options.
 */
export async function fetchServiceData<T>(config: ServiceConfig, path: string): Promise<ApiResponse<T>> {
    const url = `${config.endpoint}/${path}`;
    const timeout = config.timeout ?? 5000;
    
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(id);
        
        if (!response.ok) {
            throw new Error(`HTTP error status: ${response.status}`);
        }

        const data: T = await response.json();
        return {
            data,
            status: response.status,
            success: true,
        };
    } catch (error: unknown) {
        clearTimeout(id);
        const message = error instanceof Error ? error.message : 'Unknown error';
        throw new Error(`Service request failed: ${message}`);
    }
}

/**
 * Validates the health status of a given service configuration.
 */
export async function checkServiceHealth(config: ServiceConfig): Promise<boolean> {
    try {
        const response = await fetchServiceData<{ status: string }>(config, 'health');
        return response.success && response.data.status === 'ok';
    } catch {
        return false;
    }
}
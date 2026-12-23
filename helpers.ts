export function isNone(value: unknown): value is null | undefined {
    return value === null || value === undefined;
}

export function ensureString(value: unknown, fallback: string = ''): string {
    if (typeof value === 'string') {
        return value;
    }
    if (isNone(value)) {
        return fallback;
    }
    return String(value);
}

export function chunkArray<T>(array: T[], size: number): T[][] {
    if (size <= 0) {
        throw new Error('Chunk size must be greater than zero');
    }
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}

export function compact<T>(array: (T | null | undefined)[]): T[] {
    return array.filter((item): item is T => !isNone(item));
}

export function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

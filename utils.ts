export function isNone(value: unknown): boolean {
    return value === null || value === undefined;
}

export function ensureString(value: unknown): string {
    if (isNone(value)) {
        return '';
    }
    return String(value);
}

export function chunk<T>(array: T[], size: number): T[][] {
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

export function unique<T>(array: T[]): T[] {
    return Array.from(new Set(array));
}

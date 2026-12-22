export function isNone(value: unknown): boolean {
    return value === null || value === undefined;
}

export function ensureList<T>(value: T | T[] | null | undefined): T[] {
    if (isNone(value)) {
        return [];
    }
    return Array.isArray(value) ? value : [value];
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

export function slugify(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-');
}

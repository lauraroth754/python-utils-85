export function compact<T>(array: (T | null | undefined | false | 0 | "")[]): T[] {
    return array.filter((item): item is T => Boolean(item));
}

export function chunk<T>(array: T[], size: number): T[][] {
    if (size <= 0) {
        throw new Error("Chunk size must be greater than zero");
    }
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}

export function groupBy<T, K extends string | number | symbol>(array: T[], keyFn: (item: T) => K): Record<K, T[]> {
    return array.reduce((acc, item) => {
        const key = keyFn(item);
        if (!acc[key]) {
            acc[key] = [];
        }
        acc[key].push(item);
        return acc;
    }, {} as Record<K, T[]>);
}

export function unique<T>(array: T[]): T[] {
    return Array.from(new Set(array));
}

export function deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    if (obj instanceof Date) {
        return new Date(obj.getTime()) as unknown as T;
    }
    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item)) as unknown as T;
    }
    const clone = {} as Record<string, any>;
    for (const key of Object.keys(obj)) {
        clone[key] = deepClone((obj as Record<string, any>)[key]);
    }
    return clone as T;
}

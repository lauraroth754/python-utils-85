export function chunk<T>(array: T[], size: number): T[][] {
    if (size <= 0) throw new Error('Size must be greater than zero');
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}

export function compact<T>(array: (T | null | undefined | false | 0 | '')[]): T[] {
    return array.filter((item): item is T => Boolean(item));
}

export function groupBy<T, K extends keyof any>(array: T[], key: (item: T) => K): Record<K, T[]> {
    return array.reduce((acc, item) => {
        const groupKey = key(item);
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
    }, {} as Record<K, T[]>);
}

export function unique<T>(array: T[]): T[] {
    return Array.from(new Set(array));
}

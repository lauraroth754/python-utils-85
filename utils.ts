export type GenericFunction = (...args: any[]) => any;

export function memoize<T extends GenericFunction>(fn: T): T {
    const cache = new Map<string, any>();
    return ((...args: any[]) => {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn(...args);
        cache.set(key, result);
        return result;
    }) as T;
}

export class LRUCache<K, V> {
    private cache = new Map<K, V>();
    constructor(private readonly limit: number = 100) {}

    get(key: K): V | undefined {
        const val = this.cache.get(key);
        if (val !== undefined) {
            this.cache.delete(key);
            this.cache.set(key, val);
        }
        return val;
    }

    set(key: K, value: V): void {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.limit) {
            const firstKey = this.cache.keys().next().value;
            if (firstKey !== undefined) this.cache.delete(firstKey);
        }
        this.cache.set(key, value);
    }

    size(): number {
        return this.cache.size;
    }

    clear(): void {
        this.cache.clear();
    }
}
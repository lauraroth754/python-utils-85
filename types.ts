export type Primitive = string | number | boolean | null | undefined;

export type JsonValue = Primitive | JsonValue[] | { [key: string]: JsonValue };

export interface Dict<T = any> {
    [key: string]: T;
}

export type Predicate<T> = (value: T, index: number, array: T[]) => boolean;

export type Mapper<T, U> = (value: T, index: number, array: T[]) => U;

export interface Result<T, E = Error> {
    success: boolean;
    data?: T;
    error?: E;
}

export function isDefined<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}

export function ensureString(value: unknown): string {
    if (typeof value === 'string') {
        return value;
    }
    if (value === null || value === undefined) {
        return '';
    }
    return String(value);
}

export function safeCast<T>(value: unknown): T | null {
    try {
        return value as T;
    } catch {
        return null;
    }
}

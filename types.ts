export type Primitive = string | number | boolean | null | undefined;

export type JsonObject = {
    [key: string]: Primitive | JsonObject | JsonArray;
};

export type JsonArray = Array<Primitive | JsonObject | JsonArray>;

export type Dict<T = any> = Record<string, T>;

export type Predicate<T> = (value: T) => boolean;

export type Comparator<T> = (a: T, b: T) => number;

export interface Result<T, E = Error> {
    success: boolean;
    value?: T;
    error?: E;
}

export class PythonUtilsError extends Error {
    constructor(message: string, public readonly code: string = "UNKNOWN_ERROR") {
        super(message);
        this.name = "PythonUtilsError";
        Object.setPrototypeOf(this, PythonUtilsError.prototype);
    }
}

export function isDict(value: unknown): value is Dict {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function ensureError(error: unknown): Error {
    if (error instanceof Error) {
        return error;
    }
    return new PythonUtilsError(String(error), "NON_ERROR_EXCEPTION");
}

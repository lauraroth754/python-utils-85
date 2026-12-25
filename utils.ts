export interface ProcessingConfig {
    strict: boolean;
    maxRetries: number;
    timeoutMs: number;
}

export type InputValue = string | number | boolean | null;

export function validateInput(value: unknown): asserts value is InputValue {
    if (value === undefined) {
        throw new TypeError("Undefined input value is not allowed");
    }
    
    const type = typeof value;
    if (
        type !== "string" &&
        type !== "number" &&
        type !== "boolean" &&
        value !== null
    ) {
        throw new TypeError(`Invalid input type: ${type}`);
    }
}

export function processInputs(inputs: unknown[], config: ProcessingConfig): InputValue[] {
    if (!Array.isArray(inputs)) {
        throw new TypeError("Inputs must be an array");
    }

    const results: InputValue[] = [];
    
    for (const input of inputs) {
        validateInput(input);
        if (config.strict && input === null) {
            continue;
        }
        results.push(input);
    }

    return results;
}

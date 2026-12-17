/**
 * Utility functions for python-utils-85 data transformation
 */

export interface PythonData {
  id: string;
  values: number[];
  metadata: Record<string, unknown>;
}

/**
 * Calculates the arithmetic mean of a number array
 */
export const calculateMean = (numbers: number[]): number => {
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
};

/**
 * Filters data based on a minimum threshold value
 */
export const filterByThreshold = (
  data: PythonData[],
  threshold: number
): PythonData[] => {
  return data.filter((item) => calculateMean(item.values) >= threshold);
};

/**
 * Normalizes numeric values in a collection
 */
export const normalizeValues = (numbers: number[]): number[] => {
  const max = Math.max(...numbers, 0);
  if (max === 0) return numbers;
  return numbers.map((n) => n / max);
};

/**
 * Formats a key-value pair into a snake_case string representation
 */
export const formatSnakeCase = (key: string, value: string): string => {
  const formattedKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
  return `${formattedKey}_${value.toLowerCase()}`;
};
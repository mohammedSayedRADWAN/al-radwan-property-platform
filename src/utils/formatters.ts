/**
 * formatters.ts
 * Pure TypeScript utilities for formatting domain values.
 */

/**
 * Parses a string input with possible commas into a strict Number.
 * Example: "1,500,000" -> 1500000
 */
export function parseNumericInput(value: string | number): number {
  if (typeof value === 'number') return value;
  if (!value) return 0;
  
  const parsed = Number(value.replace(/,/g, ''));
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Formats a number to a localized Egyptian Pound (EGP) string.
 * Example: 1500000 -> "1,500,000 EGP"
 */
export function formatCurrency(value: number | string): string {
  const parsedValue = typeof value === 'string' ? parseNumericInput(value) : value;
  if (typeof parsedValue !== 'number' || isNaN(parsedValue)) {
    return "0 EGP";
  }
  
  return `${parsedValue.toLocaleString('en-US')} EGP`;
}

/**
 * validators.ts
 * Pure TypeScript utilities for validating domain logic inputs.
 */

export function validatePrice(price: number | string | undefined | null): boolean {
  if (price === undefined || price === null || price === '') return false;
  const num = typeof price === 'string' ? Number(price) : price;
  return !isNaN(num) && num > 0;
}

export function validateTitle(title: string | undefined | null): boolean {
  if (!title) return false;
  return title.trim().length >= 5;
}

export function validateImageUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
}

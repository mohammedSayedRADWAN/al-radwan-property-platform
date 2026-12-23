import { describe, it, expect } from 'vitest';
import { validatePrice, validateTitle, validateImageUrl } from '../validators';

describe('validators', () => {
  describe('validatePrice', () => {
    it('should validate positive numbers', () => {
      expect(validatePrice(100)).toBe(true);
      expect(validatePrice('500')).toBe(true);
    });

    it('should reject non-positive inputs', () => {
      expect(validatePrice(0)).toBe(false);
      expect(validatePrice(-50)).toBe(false);
      expect(validatePrice(null)).toBe(false);
      expect(validatePrice('')).toBe(false);
      expect(validatePrice('abc')).toBe(false);
    });
  });

  describe('validateTitle', () => {
    it('should pass strings with length >= 5', () => {
      expect(validateTitle('Luxury Villa')).toBe(true);
      expect(validateTitle('12345')).toBe(true);
    });

    it('should fail missing or short titles', () => {
      expect(validateTitle('abc')).toBe(false);
      expect(validateTitle('    ')).toBe(false);
      expect(validateTitle(null)).toBe(false);
      expect(validateTitle(undefined)).toBe(false);
    });
  });

  describe('validateImageUrl', () => {
    it('should validate http and https schemas', () => {
      expect(validateImageUrl('http://example.com/image.jpg')).toBe(true);
      expect(validateImageUrl('https://example.com/logo.png')).toBe(true);
    });

    it('should reject invalid schemas or structures', () => {
      expect(validateImageUrl('ftp://example.com')).toBe(false);
      expect(validateImageUrl('not-a-url')).toBe(false);
      expect(validateImageUrl(null)).toBe(false);
      expect(validateImageUrl('')).toBe(false);
    });
  });
});

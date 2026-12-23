import { describe, it, expect } from 'vitest';
import { formatCurrency, parseNumericInput } from '../formatters';

describe('formatters', () => {
  describe('parseNumericInput', () => {
    it('should strictly parse strings with commas', () => {
      expect(parseNumericInput('1,500,000')).toBe(1500000);
      expect(parseNumericInput('1,000')).toBe(1000);
      expect(parseNumericInput('100,200,300')).toBe(100200300);
    });

    it('should handle raw numbers', () => {
      expect(parseNumericInput(1234)).toBe(1234);
    });

    it('should return 0 for invalid inputs', () => {
      expect(parseNumericInput('')).toBe(0);
      expect(parseNumericInput('abc')).toBe(0);
    });
  });

  describe('formatCurrency', () => {
    it('should securely evaluate raw numbers dropping EGP', () => {
      expect(formatCurrency(1500000)).toBe('1,500,000 EGP');
    });

    it('should format string numbers', () => {
      expect(formatCurrency('1500000')).toBe('1,500,000 EGP');
      expect(formatCurrency('1,500,000')).toBe('1,500,000 EGP');
    });

    it('should gracefully fallback if invalid input provided', () => {
      expect(formatCurrency('abc')).toBe('0 EGP');
      expect(formatCurrency('')).toBe('0 EGP');
    });
  });
});

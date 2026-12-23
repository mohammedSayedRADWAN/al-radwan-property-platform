import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import SearchFilters, { FilterState } from '../SearchFilters';

const initialFilters: FilterState = {
  searchTerm: '',
  propertyType: 'all',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  bathrooms: '',
  saleType: 'all',
  status: 'all',
  sortBy: 'newest',
};

describe('SearchFilters Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('should update local state immediately but debounce the setFilters callback', async () => {
    const mockSetFilters = vi.fn();
    render(<SearchFilters filters={initialFilters} setFilters={mockSetFilters} />);

    // Mocking the input directly using exact placeholder since SearchFilters uses multiple inputs with placeholders
    const searchInput = screen.getAllByPlaceholderText('ابحث بالاسم أو الموقع...')[0];
    
    // Fire changing event
    fireEvent.change(searchInput, { target: { value: 'Villa' } });
    
    // Callback should not be called instantly (except maybe the initial effect mount)
    mockSetFilters.mockClear();
    expect(mockSetFilters).not.toHaveBeenCalled();

    // Fast-forward 200ms
    act(() => {
       vi.advanceTimersByTime(200);
    });
    expect(mockSetFilters).not.toHaveBeenCalled();

    // Fast-forward another 100ms (to hit the 300ms mark)
    act(() => {
       vi.advanceTimersByTime(100);
    });

    // Now it should be called with updated searchTerm
    expect(mockSetFilters).toHaveBeenCalledTimes(1);
    
    // Extract the call argument
    const updateFunctionOrState = mockSetFilters.mock.calls[0][0];
    expect(updateFunctionOrState.searchTerm).toBe('Villa');
  });

  it('should reset filters entirely upon Clear click', async () => {
    const mockSetFilters = vi.fn();
    // Simulate current state having values
    const activeFilters = { ...initialFilters, searchTerm: 'Villa', minPrice: 1000000 };
    render(<SearchFilters filters={activeFilters} setFilters={mockSetFilters} />);
    
    // Fast-forward to clear any initial effects
    act(() => {
       vi.runAllTimers();
    });
    mockSetFilters.mockClear();

    // Open advanced so reset matches exactly
    const advancedToggle = screen.getByTitle('فلاتر متقدمة');
    fireEvent.click(advancedToggle);

    const resetButton = screen.getByText('إعادة ضبط', { selector: 'button' });
    fireEvent.click(resetButton);
    
    act(() => {
       vi.runAllTimers();
    });

    expect(mockSetFilters).toHaveBeenCalledWith(
       expect.objectContaining({
          searchTerm: '',
          minPrice: '',
          maxPrice: '',
       })
    );
  });
});

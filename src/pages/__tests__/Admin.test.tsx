import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import Admin from '../Admin';

// Extract chains to maintain referential identity across calls
const mockSelect = vi.fn().mockReturnThis();
const mockSingle = vi.fn().mockResolvedValue({ data: { id: 'test-123' }, error: null });
const mockInsert = vi.fn(() => ({ select: mockSelect, single: mockSingle }));
const mockOrder = vi.fn().mockResolvedValue({ data: [], error: null });
const mockUpdate = vi.fn().mockReturnThis();
const mockDelete = vi.fn().mockReturnThis();
const mockEq = vi.fn().mockReturnThis();

const mockFromObj = {
  select: mockSelect,
  order: mockOrder,
  insert: mockInsert,
  update: mockUpdate,
  delete: mockDelete,
  eq: mockEq,
};

// 1. Architecture: Provide vi.mock directly inside the test file
vi.mock('@/integrations/supabase/client', () => {
  return {
    supabase: {
      channel: vi.fn(() => ({
         on: vi.fn().mockReturnThis(),
         subscribe: vi.fn(),
      })),
      removeChannel: vi.fn(),
      from: vi.fn(() => mockFromObj),
    },
  };
});

// Mock AuthContext
vi.mock('@/contexts/AuthContext', () => ({
  useAuth: vi.fn(() => ({ user: { id: 'admin-123' } })),
  AuthProvider: ({ children }: any) => <div>{children}</div>
}));

// Import after the mock to ensure reference captures.
import { supabase } from '@/integrations/supabase/client';

const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
});

const renderAdmin = () => {
    return render(
        <QueryClientProvider client={queryClient}>
           <BrowserRouter>
              <Admin />
              <Toaster />
           </BrowserRouter>
        </QueryClientProvider>
    );
};

describe('Admin interactions', () => {
   beforeEach(() => {
     vi.clearAllMocks();
     queryClient.clear();
   });

   it('should call Supabase insert effectively when adding new property form is submitted', async () => {
      renderAdmin();
      
      // Wait for data fetching to complete its empty pass
      await waitFor(() => {
          expect(screen.queryByRole('status')).not.toBeInTheDocument(); // wait for loader to disappear if any
          expect(screen.getByText('Add Property')).toBeInTheDocument();
      });

      const user = userEvent.setup();
      
      // Launch the Add Property form
      await user.click(screen.getByText('Add Property'));
      
      // We expect the form to be displayed containing a 'Title' input
      const titleInput = await waitFor(() => screen.getByRole('textbox', { name: /title/i }));
      await user.type(titleInput, 'New Test Villa');
      
      const priceInput = screen.getByRole('spinbutton', { name: /price/i });
      await user.type(priceInput, '5000000');

      const locationInput = screen.getByRole('textbox', { name: /location/i });
      await user.type(locationInput, 'Test City');

      // Identify the submit button within the form
      const submitBtn = screen.getByRole('button', { name: /Add Property/i });
      
      const formElement = submitBtn.closest('form');
      expect(formElement).not.toBeNull();
      fireEvent.submit(formElement!);

      await waitFor(() => {
         expect(supabase.from).toHaveBeenCalledWith('properties');
         
         // In Vitest, mockFromObj methods are now directly referenced
         const fromMock = supabase.from as any;
         // Grab the shared insert mock object returned by from()
         const insertMock = fromMock().insert;
         
         expect(insertMock).toHaveBeenCalled();
         const insertPayload = insertMock.mock.calls[0][0];

         expect(insertPayload).toEqual(
             expect.objectContaining({
                 title: 'New Test Villa',
                 price: 5000000,
                 location: 'Test City'
             })
         );
      });
   });
});

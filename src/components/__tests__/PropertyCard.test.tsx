import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import PropertyCard from '../PropertyCard';

const mockProperty = {
  id: '1',
  title: 'Beautiful Villa',
  price: 5000000,
  down_payment: 500000,
  area_sqm: 350,
  bedrooms: 4,
  bathrooms: 3,
  installments_years: 5,
  location: 'Cairo',
  full_description: 'A beautiful villa',
  property_type: 'Villa',
  sale_type: 'primary',
  status: 'available',
  payment_method: 'both',
  ref_number: 'VIL-123',
  developer_name: 'Emaar',
  amenities: ['Pool'],
  images: ['/test-img.jpg'],
  video_urls: [],
  created_at: new Date().toISOString(),
  updated_at: null,
};

describe('PropertyCard', () => {
  it('should render property details correctly', () => {
    render(
      <BrowserRouter>
        <PropertyCard property={mockProperty as any} />
      </BrowserRouter>
    );

    expect(screen.getByText('Beautiful Villa')).toBeInTheDocument();
    expect(screen.getByText('Cairo')).toBeInTheDocument();
    expect(screen.getByTestId('property-price')).toHaveTextContent('5,000,000 EGP');
    expect(screen.getByText('4 غرف')).toBeInTheDocument();
    expect(screen.getByText('3 حمام')).toBeInTheDocument();
  });

  it('should apply the blur effect when status is sold', () => {
    const soldProperty = { ...mockProperty, status: 'sold' };
    const { container } = render(
      <BrowserRouter>
        <PropertyCard property={soldProperty as any} />
      </BrowserRouter>
    );

    // The parent div should have grayscale and blur classes applied
    const cardElement = container.querySelector('.grayscale.blur-\\[2px\\].opacity-80');
    expect(cardElement).toBeInTheDocument();
  });
  
  it('should not apply the blur effect when status is available', () => {
    const { container } = render(
      <BrowserRouter>
        <PropertyCard property={mockProperty as any} />
      </BrowserRouter>
    );

    const cardElement = container.querySelector('.grayscale.blur-\\[2px\\].opacity-80');
    expect(cardElement).not.toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { SectionRenderer } from './SectionRenderer';
import { PortfolioSection } from '../model/AppData.interface';
import { Images } from './Images';

// Mock Images object
jest.mock('./Images', () => ({
  Images: {
    MathDark1: 'mocked-math-image.jpg',
    SignalsDark: 'mocked-signals-image.jpg'
  }
}));

describe('SectionRenderer', () => {
  const mockDefaultSection: PortfolioSection = {
    id: 'default-section',
    title: 'Default Section',
    type: 'default',
    description: 'A default section',
    portfolioPageItems: [{
      title: 'Item 1',
      contents: 'Content 1'
    }]
  };

  const mockCarouselSection: PortfolioSection = {
    id: 'gallery',
    title: 'Gallery Section',
    type: 'carousel',
    description: 'A carousel section',
    carouselItems: [{
      image: 'MathDark1',
      title: 'Math',
      description: 'Math description'
    }]
  };

  it('renders default section correctly', () => {
    render(<SectionRenderer section={mockDefaultSection} />);
    expect(screen.getByRole('heading', { name: 'Default Section' })).toBeInTheDocument();
    expect(screen.getByText('A default section')).toBeInTheDocument();
  });

  it('renders carousel section correctly', () => {
    render(<SectionRenderer section={mockCarouselSection} />);
    expect(screen.getByRole('heading', { name: 'Gallery Section' })).toBeInTheDocument();
    expect(screen.getByText('A carousel section')).toBeInTheDocument();
  });

  it('defaults to portfolio page when type is not specified', () => {
    const sectionWithoutType: PortfolioSection = {
      ...mockDefaultSection,
      type: undefined
    };
    render(<SectionRenderer section={sectionWithoutType} />);
    expect(screen.getByRole('heading', { name: 'Default Section' })).toBeInTheDocument();
  });
});

// Export empty object to make it a module
export {};

import { render, screen } from '@testing-library/react';
import { CarouselSection } from './CarouselSection';
import { PortfolioSection } from '../model/AppData.interface';
import { Images } from './Images';

// Mock Images object
jest.mock('./Images', () => ({
  Images: {
    SignalsDark: 'mocked-signals-image.jpg',
    MathDark1: 'mocked-math-image.jpg',
    Networks: 'mocked-networks-image.jpg'
  }
}));

describe('CarouselSection', () => {
  const mockSection: PortfolioSection = {
    id: 'gallery',
    title: 'My Work Gallery',
    type: 'carousel',
    description: 'My work showcase',
    backgroundImage: 'SignalsDark',
    carouselItems: [
      {
        image: 'MathDark1',
        title: 'Mathematics & Algorithms',
        description: 'Deep learning and mathematical modeling',
        caption: 'Advanced computational algorithms'
      },
      {
        image: 'Networks',
        title: 'Network Systems',
        description: 'Building scalable network architectures',
        caption: 'Cloud infrastructure and networking'
      }
    ]
  };

  it('renders carousel section with title and description', () => {
    render(<CarouselSection section={mockSection} />);
    expect(screen.getByRole('heading', { name: 'My Work Gallery' })).toBeInTheDocument();
    expect(screen.getByText('My work showcase')).toBeInTheDocument();
  });

  it('renders carousel items with content', () => {
    render(<CarouselSection section={mockSection} />);
    expect(screen.getAllByText('Mathematics & Algorithms')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Deep learning and mathematical modeling')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Advanced computational algorithms')[0]).toBeInTheDocument();
    expect(screen.getAllByAltText('Mathematics & Algorithms')[0]).toHaveAttribute('src', 'mocked-math-image.jpg');
  });

  it('returns null when no carousel items are provided', () => {
    const { container } = render(
      <CarouselSection 
        section={{ 
          ...mockSection, 
          carouselItems: undefined 
        }} 
    />);
    expect(container.firstChild).toBeNull();
  });
});

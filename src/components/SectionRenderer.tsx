import React from 'react';
import { PortfolioSection } from '../model/AppData.interface';
import { PortfolioPage } from './PortfolioPage';
import { CarouselSection } from './CarouselSection';

interface SectionRendererProps {
  section: PortfolioSection;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({ section }) => {
  switch (section.type) {
    case 'carousel':
      return <CarouselSection section={section} />;
    case 'default':
    default:
      return <PortfolioPage {...section} />;
  }
};

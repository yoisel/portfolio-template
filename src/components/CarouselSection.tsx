import React from 'react';
import { Typography, Grid } from '@mui/material';
import { PortfolioSection } from '../model/AppData.interface';
import { ImageCarousel } from './ImageCarousel';
import { Images } from './Images';
import { StyledSection } from './StyledSection';

interface CarouselSectionProps {
  section: PortfolioSection;
}

export const CarouselSection: React.FC<CarouselSectionProps> = ({ section }) => {
  if (!section.carouselItems || section.carouselItems.length === 0) {
    return null;
  }

  return (
    <StyledSection
      id={section.id}
      container
      spacing={3}
      backgroundImage={section.backgroundImage ? Images[section.backgroundImage] : ''}
    >
      {(section.title || section.description) && (
        <Grid item xs={12} md={12}>
          {section.title && (
            <Typography variant='h4' component='h4'>
              {section.title}
            </Typography>
          )}
          {section.description && (
            <Typography variant='h6' component='h6'>
              {section.description}
            </Typography>
          )}
        </Grid>
      )}
      <Grid item xs={12}>
        <ImageCarousel slides={section.carouselItems} />
      </Grid>
    </StyledSection>
  );
};

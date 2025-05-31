import React from 'react';
import Slider from 'react-slick';
import { Box, Typography } from '@mui/material';
import { CarouselItem } from '../model/AppData.interface';
import { Images } from './Images';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface ImageCarouselProps {
  slides: CarouselItem[];
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ slides }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  } as const;

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '800px',
        margin: '0 auto',
        '.slick-dots': {
          bottom: -45
        },
        '.slick-dots li button:before': {
          color: 'white'
        },
        '.slick-prev, .slick-next': {
          zIndex: 1,
          '&:before': {
            fontSize: '2rem'
          }
        },
        '.slick-prev': { left: 15 },
        '.slick-next': { right: 15 }
      }}
    >
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <Box key={index} sx={{ position: 'relative' }}>
            <img
              src={Images[slide.image]}
              alt={slide.title || 'Carousel slide'}
              style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover' }}
            />
            {(slide.title || slide.description || slide.caption) && (
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  bgcolor: 'rgba(0,0,0,0.7)',
                  color: 'white',
                  padding: 2
                }}
              >
                {slide.title && (
                  <Typography variant='h6' gutterBottom>
                    {slide.title}
                  </Typography>
                )}
                {slide.description && (
                  <Typography variant='body1' gutterBottom>
                    {slide.description}
                  </Typography>
                )}
                {slide.caption && <Typography variant='caption'>{slide.caption}</Typography>}
              </Box>
            )}
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

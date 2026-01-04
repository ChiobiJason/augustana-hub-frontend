import { useState, useEffect } from 'react';
import './ImageCarousel.css';

/**
 * ImageCarousel Component - Displays images in a carousel with navigation
 * @param {Array} images - Array of image objects with src and alt properties
 * @param {number} autoSlideInterval - Auto-slide interval in milliseconds (0 to disable)
 * @param {boolean} showArrows - Whether to show navigation arrows (default: true)
 */
const ImageCarousel = ({ 
  images = [], 
  autoSlideInterval = 5000,
  showArrows = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    if (autoSlideInterval > 0 && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
      }, autoSlideInterval);

      return () => clearInterval(interval);
    }
  }, [autoSlideInterval, images.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="image-carousel">
      <div className="carousel-container">
        {/* Previous Button */}
        {images.length > 1 && showArrows && (
          <button 
            className="carousel-button carousel-button-prev"
            onClick={goToPrevious}
            aria-label="Previous image"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        )}

        {/* Images */}
        <div className="carousel-slides">
          {images.map((image, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
            >
              <img
                src={image.src}
                alt={image.alt || `Carousel image ${index + 1}`}
                className="carousel-image"
              />
            </div>
          ))}
        </div>

        {/* Next Button */}
        {images.length > 1 && showArrows && (
          <button 
            className="carousel-button carousel-button-next"
            onClick={goToNext}
            aria-label="Next image"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        )}
      </div>

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="carousel-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;


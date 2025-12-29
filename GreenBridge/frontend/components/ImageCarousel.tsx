import React, { useState } from 'react';

interface ImageCarouselProps {
  images: string[];
  productName: string;
  isOrganic?: boolean;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, productName, isOrganic }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100 border border-border-light dark:border-border-dark group">
        {isOrganic && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-text-main">
            Organic
          </span>
        )}
        <img
          src={images[currentImageIndex]}
          alt={`${productName} - Image ${currentImageIndex + 1}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 dark:bg-black/50 p-2 shadow-lg hover:bg-white dark:hover:bg-black transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <span className="material-symbols-outlined text-text-main dark:text-white">chevron_left</span>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 dark:bg-black/50 p-2 shadow-lg hover:bg-white dark:hover:bg-black transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <span className="material-symbols-outlined text-text-main dark:text-white">chevron_right</span>
            </button>
          </>
        )}

        {/* Favorite Button */}
        <button className="absolute bottom-4 right-4 rounded-full bg-white p-2 shadow-lg hover:bg-gray-50 dark:bg-background-dark dark:text-white transition-colors">
          <span className="material-symbols-outlined block">favorite</span>
        </button>

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-medium">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => handleThumbnailClick(index)}
            className={`aspect-square overflow-hidden rounded-lg border-2 ${
              index === currentImageIndex ? 'border-primary' : 'border-transparent'
            } bg-gray-100 hover:border-primary/50 transition-colors`}
          >
            <img
              src={image}
              alt={`${productName} thumbnail ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
        
        {/* Video Placeholder (if needed) */}
        {/* {images.length < 4 && (
          <button className="aspect-square overflow-hidden rounded-lg border border-transparent bg-gray-100 hover:border-primary/50 flex items-center justify-center bg-gray-200 text-gray-500">
            <span className="material-symbols-outlined">play_circle</span>
          </button>
        )} */}
      </div>
    </div>
  );
};

export default ImageCarousel;

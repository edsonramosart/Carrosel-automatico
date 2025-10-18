import React, { useState, useEffect, useCallback, forwardRef } from 'react';
import type { CarouselSlideData } from '../types';

interface CarouselProps {
  slides: CarouselSlideData[];
}

const ChevronLeftIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
);


export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(({ slides }, ref) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  }, [slides.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };
  
  useEffect(() => {
    if (slides.length > 1) {
      const timer = setInterval(goToNext, 5000);
      return () => clearInterval(timer);
    }
  }, [slides, goToNext]);


  if (!slides || slides.length === 0) {
    return null;
  }
  
  return (
    <div className="w-full max-w-lg mx-auto aspect-square relative overflow-hidden rounded-xl shadow-lg bg-gray-900 border border-gray-700">
      {/* Slide Content Container */}
      <div className="w-full h-full" ref={ref}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            {slide.type === 'cover' && (
              <div className="w-full h-full relative">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-8">
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center leading-tight shadow-text">
                    {slide.title}
                  </h2>
                </div>
              </div>
            )}
            {slide.type === 'content' && (
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 p-8 flex flex-col justify-center items-center text-center">
                <h3 className="text-3xl font-bold text-indigo-400 mb-4">{slide.heading}</h3>
                <p className="text-lg text-gray-300">{slide.summary}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button onClick={goToPrevious} className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/30 hover:bg-black/60 p-2 rounded-full text-white transition-colors">
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <button onClick={goToNext} className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/30 hover:bg-black/60 p-2 rounded-full text-white transition-colors">
        <ChevronRightIcon className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-indigo-500 scale-125' : 'bg-gray-500'}`}
          ></button>
        ))}
      </div>
    </div>
  );
});

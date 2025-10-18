import React, { useRef, useState } from 'react';
import { Loader } from './Loader';
import { Carousel } from './Carousel';
import type { CarouselSlideData } from '../types';

// Declara a biblioteca global 'htmlToImage' para o TypeScript
declare const htmlToImage: {
  toPng: (element: HTMLElement, options?: object) => Promise<string>;
};

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  slides: CarouselSlideData[];
}

const InfoIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09l2.846.813-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.624l-.259-1.035a3.375 3.375 0 00-2.455-2.456L13.15 16.5l1.036-.259a3.375 3.375 0 002.455-2.456L17.25 12l.259 1.035a3.375 3.375 0 002.456 2.456L21 15.75l-1.035.259a3.375 3.375 0 00-2.456 2.456l-.259 1.035z" />
    </svg>
);

const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, slides }) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!carouselRef.current || slides.length === 0 || typeof htmlToImage === 'undefined') {
      console.error("Carousel ref not found or html-to-image library not loaded.");
      return;
    }
    setIsDownloading(true);
    
    try {
      const slideElements = carouselRef.current.children;
      for (let i = 0; i < slideElements.length; i++) {
        const slideElement = slideElements[i] as HTMLElement;
        
        try {
          const dataUrl = await htmlToImage.toPng(slideElement, { 
            quality: 0.98, 
            pixelRatio: 2, // Double resolution for better quality
            // Override style for capture to ensure hidden slides are visible
            style: { opacity: '1' }
          });
          
          const link = document.createElement('a');
          link.download = `carousel-slide-${i + 1}.png`;
          link.href = dataUrl;
          document.body.appendChild(link); // Required for Firefox
          link.click();
          document.body.removeChild(link);
          
          // Wait a bit between downloads to not overwhelm the browser
          await new Promise(resolve => setTimeout(resolve, 300));

        } catch (captureError) {
          console.error(`Falha ao capturar o slide ${i + 1}:`, captureError);
        }
      }
    } catch (e) {
      console.error("Falha no download:", e);
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="text-center text-red-400 bg-red-900/50 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-2">Ocorreu um Erro</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (slides.length > 0) {
    return (
      <div className="flex flex-col items-center gap-6 w-full">
        <Carousel ref={carouselRef} slides={slides} />
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full max-w-lg bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-400 flex items-center justify-center gap-3"
        >
          <DownloadIcon className="w-6 h-6" />
          {isDownloading ? 'Baixando...' : 'Baixar Imagens'}
        </button>
      </div>
    );
  }

  return (
    <div className="text-center text-gray-500">
        <InfoIcon className="w-16 h-16 mx-auto mb-4 text-gray-600"/>
        <h3 className="text-xl font-bold text-gray-300">Seu carrossel aparecerá aqui</h3>
        <p>Preencha os detalhes à esquerda e clique em "Gerar" para ver a mágica acontecer.</p>
    </div>
  );
};
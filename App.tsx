import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ArticleInput } from './components/ArticleInput';
import { Carousel } from './components/Carousel';
import { Loader } from './components/Loader';
import { generateCarouselContent } from './services/geminiService';
import type { CarouselSlideData } from './types';
import { Header } from './components/Header';
import { ResultDisplay } from './components/ResultDisplay';

const App: React.FC = () => {
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [articleUrl, setArticleUrl] = useState<string>('');
  const [slides, setSlides] = useState<CarouselSlideData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!coverImage) {
      setError('Por favor, faça o upload de uma imagem de capa.');
      return;
    }
    if (!articleUrl.trim()) {
      setError('Por favor, cole o link do artigo.');
      return;
    }
     try {
      new URL(articleUrl);
    } catch (_) {
      setError('Por favor, insira um link válido.');
      return;
    }


    setIsLoading(true);
    setError(null);
    setSlides([]);

    try {
      const result = await generateCarouselContent(articleUrl);
      
      const finalSlides: CarouselSlideData[] = [
        {
          type: 'cover',
          image: coverImage,
          title: result.title,
        },
        ...result.slides.map(slide => ({
          type: 'content',
          heading: slide.heading,
          summary: slide.summary,
        } as CarouselSlideData))
      ];
      
      setSlides(finalSlides);

    } catch (e) {
      console.error(e);
      if (e instanceof Error) {
        setError(`Falha ao gerar o carrossel: ${e.message}`);
      } else {
        setError('Falha ao gerar o carrossel. Por favor, tente novamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white selection:bg-indigo-500 selection:text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Section */}
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 shadow-2xl shadow-gray-950/50 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">1. Crie seu Carrossel</h2>
            <ImageUploader onImageUpload={setCoverImage} />
            <ArticleInput value={articleUrl} onChange={setArticleUrl} />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-400"
            >
              {isLoading ? 'Gerando...' : 'Gerar Carrossel'}
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 shadow-2xl shadow-gray-950/50 min-h-[500px] flex items-center justify-center">
            <ResultDisplay
              isLoading={isLoading}
              error={error}
              slides={slides}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        Criado com IA por um Engenheiro de Frontend de classe mundial.
      </footer>
    </div>
  );
};

export default App;

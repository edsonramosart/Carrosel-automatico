
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
      <p className="mt-4 text-lg text-gray-300 font-semibold">A IA está criando sua obra-prima...</p>
      <p className="text-gray-400">Isso pode levar alguns segundos.</p>
    </div>
  );
};

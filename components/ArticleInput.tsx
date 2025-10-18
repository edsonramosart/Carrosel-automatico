import React from 'react';

interface ArticleInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const ArticleInput: React.FC<ArticleInputProps> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col">
      <label htmlFor="article-url" className="text-lg font-semibold text-gray-300 mb-2">
        Link do Artigo
      </label>
      <input
        id="article-url"
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cole o link do seu artigo aqui..."
        className="w-full p-4 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 placeholder-gray-500"
      />
    </div>
  );
};

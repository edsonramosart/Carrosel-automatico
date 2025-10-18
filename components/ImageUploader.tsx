
import React, { useState, useRef } from 'react';

interface ImageUploaderProps {
  onImageUpload: (base64: string) => void;
}

const UploadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreview(base64String);
        onImageUpload(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col">
      <label className="text-lg font-semibold text-gray-300 mb-2">Imagem de Capa</label>
      <div
        onClick={handleAreaClick}
        className="w-full h-48 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-gray-800 transition-all duration-300 bg-gray-800/50"
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        {preview ? (
          <img src={preview} alt="Pré-visualização da capa" className="h-full w-full object-cover rounded-lg" />
        ) : (
          <div className="text-center text-gray-500">
            <UploadIcon className="w-10 h-10 mx-auto mb-2" />
            <p>Clique para fazer o upload</p>
            <p className="text-sm">PNG, JPG, etc.</p>
          </div>
        )}
      </div>
    </div>
  );
};

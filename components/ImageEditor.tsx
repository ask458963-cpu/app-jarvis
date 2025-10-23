
import React, { useState, useRef, useCallback } from 'react';
import { editImage } from '../services/geminiService';
// Fix: Import `ImageIcon` to resolve 'Cannot find name' error.
import { WandSparklesIcon, ImageIcon } from './icons';

const fileToBase64 = (file: File): Promise<{ data: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [header, data] = result.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || 'application/octet-stream';
      resolve({ data, mimeType });
    };
    reader.onerror = (error) => reject(error);
  });
};


const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<{ data: string; mimeType: string; url: string } | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsLoading(true);
      setError(null);
      setEditedImage(null);
      try {
        const { data, mimeType } = await fileToBase64(file);
        setOriginalImage({ data, mimeType, url: URL.createObjectURL(file) });
      } catch (err) {
        setError('Failed to load image file.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt) {
      setError('Please upload an image and enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const newImageData = await editImage(originalImage.data, originalImage.mimeType, prompt);
      setEditedImage(`data:image/png;base64,${newImageData}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-blue-500');
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
       const syntheticEvent = { target: { files: event.dataTransfer.files } } as React.ChangeEvent<HTMLInputElement>;
       handleFileChange(syntheticEvent);
    }
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('border-blue-500');
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-blue-500');
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700 flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-white tracking-wide">AI Image Editor</h2>
      <p className="text-gray-400 text-center max-w-2xl">Upload an image and describe the changes you want to make. Let Jarvis bring your vision to life, powered by Gemini.</p>

      <div 
        className="w-full max-w-2xl aspect-video bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center relative transition-all duration-300"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        { (originalImage || editedImage) && (
            <img 
                src={editedImage || originalImage?.url} 
                alt={editedImage ? 'Edited result' : 'Original upload'} 
                className="max-w-full max-h-full object-contain rounded-md" 
            />
        )}
        { !originalImage && !editedImage && (
            <div className="text-center text-gray-400 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <ImageIcon className="h-16 w-16 mx-auto mb-4 text-gray-500"/>
              <p className="font-semibold">Click to upload or drag & drop an image</p>
              <p className="text-sm">PNG, JPG, GIF up to 10MB</p>
            </div>
        )}
        { isLoading && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center rounded-lg">
              <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-white">Generating your image...</p>
            </div>
        )}
         <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
        />
      </div>

      <div className="w-full max-w-2xl space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
            <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Add a retro filter' or 'Make the sky cosmic'"
            className="flex-grow p-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={!originalImage}
            />
            <button
            onClick={handleGenerate}
            disabled={isLoading || !originalImage || !prompt}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
            <WandSparklesIcon className="h-5 w-5" />
            <span>Generate</span>
            </button>
        </div>
        {error && <p className="text-red-400 text-center bg-red-900/20 p-3 rounded-md">{error}</p>}
      </div>
    </div>
  );
};

export default ImageEditor;
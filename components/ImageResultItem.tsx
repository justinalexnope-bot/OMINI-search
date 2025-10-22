import React from 'react';
import { ImageResult } from '../types';

interface ImageResultItemProps {
  result: ImageResult;
}

const ImageResultItem: React.FC<ImageResultItemProps> = ({ result }) => {
  return (
    <a 
      href={result.link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="group block bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-blue-500/30 transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className="relative aspect-square">
        <img
          src={result.imageUrl}
          alt={result.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <p className="text-sm text-slate-300 truncate group-hover:text-blue-400 transition-colors">
          {result.title}
        </p>
        <p className="text-xs text-slate-500 truncate">{result.source}</p>
      </div>
    </a>
  );
};

export default ImageResultItem;

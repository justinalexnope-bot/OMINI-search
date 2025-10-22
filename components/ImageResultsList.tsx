import React from 'react';
import { ImageResult } from '../types';
import ImageResultItem from './ImageResultItem';

interface ImageResultsListProps {
  results: ImageResult[];
}

const ImageResultsList: React.FC<ImageResultsListProps> = ({ results }) => {
   if (results.length === 0) {
    return (
      <div className="text-center p-8 bg-slate-800 rounded-lg">
        <h3 className="text-xl font-semibold text-white">No Image Results Found</h3>
        <p className="text-slate-400 mt-2">Try a different search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {results.map((result, index) => (
        <ImageResultItem key={`${result.imageUrl}-${index}`} result={result} />
      ))}
    </div>
  );
};

export default ImageResultsList;

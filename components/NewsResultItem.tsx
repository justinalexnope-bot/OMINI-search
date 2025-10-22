import React from 'react';
import { NewsResult } from '../types';

interface NewsResultItemProps {
  result: NewsResult;
}

const NewsResultItem: React.FC<NewsResultItemProps> = ({ result }) => {
  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-md hover:bg-slate-700/50 transition-colors">
      <a href={result.link} target="_blank" rel="noopener noreferrer" className="block group">
        <div className="flex items-center text-sm text-slate-400 mb-1">
          <span>{result.source}</span>
          {result.date && (
            <>
              <span className="mx-2">&#8226;</span>
              <span>{new Date(result.date).toLocaleDateString()}</span>
            </>
          )}
        </div>
        <h3 className="text-lg font-semibold text-blue-400 group-hover:underline">
          {result.title}
        </h3>
      </a>
      <p className="text-slate-400 mt-2 text-sm">{result.snippet}</p>
    </div>
  );
};

export default NewsResultItem;

import React from 'react';
import { SearchResult } from '../types';

interface ResultItemProps {
  result: SearchResult;
}

const ResultItem: React.FC<ResultItemProps> = ({ result }) => {
  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-md hover:bg-slate-700/50 transition-colors">
      <a href={result.link} target="_blank" rel="noopener noreferrer" className="block group">
        <h3 className="text-xl font-semibold text-blue-400 group-hover:underline truncate">
          {result.title}
        </h3>
        <p className="text-sm text-green-400 mt-1 truncate">{result.link}</p>
      </a>
      <p className="text-slate-400 mt-2 text-sm">{result.snippet}</p>
    </div>
  );
};

export default ResultItem;

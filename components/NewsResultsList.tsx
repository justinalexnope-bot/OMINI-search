import React from 'react';
import { NewsResult } from '../types';
import NewsResultItem from './NewsResultItem';

interface NewsResultsListProps {
  results: NewsResult[];
}

const NewsResultsList: React.FC<NewsResultsListProps> = ({ results }) => {
   if (results.length === 0) {
    return (
      <div className="text-center p-8 bg-slate-800 rounded-lg">
        <h3 className="text-xl font-semibold text-white">No News Results Found</h3>
        <p className="text-slate-400 mt-2">Try a different search query.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {results.map((result, index) => (
        <NewsResultItem key={`${result.link}-${index}`} result={result} />
      ))}
    </div>
  );
};

export default NewsResultsList;

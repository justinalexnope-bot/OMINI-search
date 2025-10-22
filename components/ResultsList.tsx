
import React from 'react';
import { SearchResult } from '../types';
import ResultItem from './ResultItem';

interface ResultsListProps {
  results: SearchResult[];
}

const ResultsList: React.FC<ResultsListProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="text-center p-8 bg-slate-800 rounded-lg">
        <h3 className="text-xl font-semibold text-white">No Results Found</h3>
        <p className="text-slate-400 mt-2">Try a different search query.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {results.map((result, index) => (
        <ResultItem key={`${result.link}-${index}`} result={result} />
      ))}
    </div>
  );
};

export default ResultsList;

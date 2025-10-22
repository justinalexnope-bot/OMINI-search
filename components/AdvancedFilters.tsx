import React from 'react';
import { SearchOptions, SearchEngine } from '../types';

interface AdvancedFiltersProps {
  options: SearchOptions;
  setOptions: (options: SearchOptions | ((prev: SearchOptions) => SearchOptions)) => void;
  activeEngine: SearchEngine;
}

const DATE_RANGES = [
  { value: '', label: 'Any time' },
  { value: 'd', label: 'Past 24 hours' },
  { value: 'w', label: 'Past week' },
  { value: 'm', label: 'Past month' },
  { value: 'y', label: 'Past year' },
];

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({ options, setOptions, activeEngine }) => {
  const handleOptionChange = (field: keyof SearchOptions, value: string | boolean) => {
    setOptions(prev => ({ ...prev, [field]: value }));
  };

  const isDateDisabled = activeEngine === SearchEngine.DuckDuckGo;

  return (
    <div className="p-4 bg-slate-800/50 rounded-lg mt-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="dateRange" className="block text-sm font-medium text-slate-400 mb-1">
            Date Range
          </label>
          <select
            id="dateRange"
            value={options.dateRange}
            onChange={(e) => handleOptionChange('dateRange', e.target.value)}
            disabled={isDateDisabled}
            className="w-full bg-slate-700 text-gray-200 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            title={isDateDisabled ? 'Date range is not supported by DuckDuckGo' : ''}
          >
            {DATE_RANGES.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fileType" className="block text-sm font-medium text-slate-400 mb-1">
            File Type (e.g., pdf)
          </label>
          <input
            type="text"
            id="fileType"
            value={options.fileType}
            onChange={(e) => handleOptionChange('fileType', e.target.value)}
            placeholder="pdf, docx..."
            className="w-full bg-slate-700 text-gray-200 placeholder-slate-500 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="siteSearch" className="block text-sm font-medium text-slate-400 mb-1">
            Search a specific site
          </label>
          <input
            type="text"
            id="siteSearch"
            value={options.siteSearch}
            onChange={(e) => handleOptionChange('siteSearch', e.target.value)}
            placeholder="wikipedia.org"
            className="w-full bg-slate-700 text-gray-200 placeholder-slate-500 border border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-300">Safe Search</span>
          <span className="text-xs text-slate-500">Filter explicit results</span>
        </div>
        <button
          onClick={() => handleOptionChange('safeSearch', !options.safeSearch)}
          className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 ${
            options.safeSearch ? 'bg-blue-600' : 'bg-slate-600'
          }`}
          role="switch"
          aria-checked={options.safeSearch}
        >
          <span
            className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
              options.safeSearch ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default AdvancedFilters;
import React, { useState, useCallback, useEffect } from 'react';
import { SearchEngine, SearchResult, SearchType, ImageResult, NewsResult, SearchOptions } from './types';
import { searchDuckDuckGo, searchSerper, searchSerperImages, searchSerperNews } from './services/searchService';
import SearchBar from './components/SearchBar';
import EngineSelector from './components/EngineSelector';
import ResultsList from './components/ResultsList';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';
import Tabs from './components/Tabs';
import AdvancedFilters from './components/AdvancedFilters';
import ImageResultsList from './components/ImageResultsList';
import NewsResultsList from './components/NewsResultsList';
import History from './components/History';

const MAX_HISTORY_LENGTH = 10;

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [engine, setEngine] = useState<SearchEngine>(SearchEngine.Serper);
  const [searchType, setSearchType] = useState<SearchType>(SearchType.Web);
  const [history, setHistory] = useState<string[]>([]);

  const [webResults, setWebResults] = useState<SearchResult[] | null>(null);
  const [imageResults, setImageResults] = useState<ImageResult[] | null>(null);
  const [newsResults, setNewsResults] = useState<NewsResult[] | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [options, setOptions] = useState<SearchOptions>({
    dateRange: '',
    fileType: '',
    siteSearch: '',
    safeSearch: true,
  });

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('omniSearchHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to parse search history from localStorage", error);
      localStorage.removeItem('omniSearchHistory');
    }
  }, []);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {
      setWebResults([]);
      setImageResults([]);
      setNewsResults([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (engine === SearchEngine.DuckDuckGo) {
        if (searchType === SearchType.Web) {
          setWebResults(null);
          const results = await searchDuckDuckGo(query, options);
          setWebResults(results);
        } else {
          setError(`Image and News search are not available for the DuckDuckGo engine.`);
          if (searchType === SearchType.Images) setImageResults([]);
          if (searchType === SearchType.News) setNewsResults([]);
        }
      } else { // Serper Engine
        if (searchType === SearchType.Web) {
          setWebResults(null);
          const results = await searchSerper(query, options);
          setWebResults(results);
        } else if (searchType === SearchType.Images) {
          setImageResults(null);
          const imageQuery = `${query} ${options.siteSearch || ''}`.trim();
          const results = await searchSerperImages(imageQuery, options);
          setImageResults(results);
        } else if (searchType === SearchType.News) {
          setNewsResults(null);
          const newsQuery = `${query} ${options.siteSearch || ''}`.trim();
          const results = await searchSerperNews(newsQuery, options);
          setNewsResults(results);
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [query, engine, searchType, options]);
  
  // Effect to handle re-searching when filters or engine change
  useEffect(() => {
    if (query) {
      handleSearch();
    }
  }, [options, engine]);

  // Effect to handle fetching data when tab changes
  useEffect(() => {
    if (query) {
      if (searchType === SearchType.Web && !webResults) handleSearch();
      else if (searchType === SearchType.Images && !imageResults) handleSearch();
      else if (searchType === SearchType.News && !newsResults) handleSearch();
    }
  }, [searchType, webResults, imageResults, newsResults, query, handleSearch]);


  const performSearch = (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) return;

    const newHistory = [
      trimmedQuery,
      ...history.filter(h => h.toLowerCase() !== trimmedQuery.toLowerCase())
    ].slice(0, MAX_HISTORY_LENGTH);
    setHistory(newHistory);
    localStorage.setItem('omniSearchHistory', JSON.stringify(newHistory));

    setQuery(trimmedQuery);
    setWebResults(null);
    setImageResults(null);
    setNewsResults(null);

    setTimeout(() => handleSearch(), 0);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('omniSearchHistory');
  };

  const renderResults = () => {
    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;

    switch (searchType) {
      case SearchType.Web:
        return webResults && <ResultsList results={webResults} />;
      case SearchType.Images:
        if (engine === SearchEngine.DuckDuckGo) return null; // Error message is already shown
        return imageResults && <ImageResultsList results={imageResults} />;
      case SearchType.News:
        if (engine === SearchEngine.DuckDuckGo) return null; // Error message is already shown
        return newsResults && <NewsResultsList results={newsResults} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
            OmniSearch
          </h1>
          <p className="text-lg text-slate-400">Your portal to the web.</p>
        </header>

        <div className="max-w-3xl mx-auto">
          <div className="bg-slate-800 p-4 rounded-lg shadow-2xl shadow-blue-500/10">
            <SearchBar query={query} setQuery={setQuery} onSearch={() => performSearch(query)} isLoading={isLoading} />
            <EngineSelector selectedEngine={engine} setEngine={setEngine} />
          </div>
          
          <AdvancedFilters options={options} setOptions={setOptions} activeEngine={engine} />
          <History history={history} onItemClick={performSearch} onClear={handleClearHistory} />

          <div className="mt-8">
            <Tabs activeTab={searchType} setActiveTab={setSearchType} />
            <div className="mt-6">
                {renderResults()}
                {!webResults && !imageResults && !newsResults && !isLoading && !error && (
                  <div className="text-center text-slate-500 mt-16">
                    <p>Enter a query and start your search.</p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-slate-600">
        <p>Powered by DuckDuckGo & Serper APIs</p>
      </footer>
    </div>
  );
};

export default App;
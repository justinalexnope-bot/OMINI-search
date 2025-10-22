import { SearchResult, ImageResult, NewsResult, RawDuckDuckGoResult, RawSerperResult, RawSerperImageResult, RawSerperNewsResult, SearchOptions } from '../types';

const DUCKDUCKGO_API_URL = 'https://api.duckduckgo.com/';
const SERPER_API_URL = 'https://google.serper.dev/search';
const SERPER_IMAGES_API_URL = 'https://google.serper.dev/images';
const SERPER_NEWS_API_URL = 'https://google.serper.dev/news';


// NOTE: The Serper API key should be stored in an environment variable.
// This application assumes `process.env.SERPER_API_KEY` is available.
// For local development, you might create a .env file.
const SERPER_API_KEY = process.env.SERPER_API_KEY || '4903dd71524af828b12128eafaca0ee84c04599d';

const buildQuery = (query: string, options: SearchOptions): string => {
  let enhancedQuery = query;
  if (options.siteSearch) {
    enhancedQuery += ` site:${options.siteSearch}`;
  }
  if (options.fileType) {
    enhancedQuery += ` filetype:${options.fileType}`;
  }
  return enhancedQuery.trim();
};


const normalizeDuckDuckGoResults = (data: any): SearchResult[] => {
  if (!data.RelatedTopics) {
    return [];
  }
  return data.RelatedTopics.filter((item: any) => item.FirstURL && item.Text)
    .map((item: RawDuckDuckGoResult) => ({
    link: item.FirstURL,
    title: item.Text.split(' - ')[0],
    snippet: item.Text,
  }));
};

const normalizeSerperResults = (data: any): SearchResult[] => {
  if (!data.organic) {
    return [];
  }
  return data.organic.map((item: RawSerperResult) => ({
    link: item.link,
    title: item.title,
    snippet: item.snippet,
  }));
};

const normalizeSerperImageResults = (data: any): ImageResult[] => {
  if (!data.images) {
    return [];
  }
  return data.images.map((item: RawSerperImageResult) => ({
    link: item.link,
    title: item.title,
    imageUrl: item.imageUrl,
    source: item.source,
  }));
};

const normalizeSerperNewsResults = (data: any): NewsResult[] => {
  if (!data.news) {
    return [];
  }
  return data.news.map((item: RawSerperNewsResult) => ({
    link: item.link,
    title: item.title,
    snippet: item.snippet,
    source: item.source,
    date: item.date,
  }));
};

export const searchDuckDuckGo = async (query: string, options: SearchOptions): Promise<SearchResult[]> => {
  try {
    const finalQuery = buildQuery(query, options);
    // DuckDuckGo uses kp=1 for strict, kp=-1 for moderate, kp=-2 for off.
    const safeSearchParam = options.safeSearch ? 'kp=1' : 'kp=-2';
    const response = await fetch(`${DUCKDUCKGO_API_URL}?q=${encodeURIComponent(finalQuery)}&format=json&pretty=1&${safeSearchParam}`);
    if (!response.ok) {
      throw new Error('Failed to fetch from DuckDuckGo API.');
    }
    const data = await response.json();
    return normalizeDuckDuckGoResults(data);
  } catch (error) {
    console.error('DuckDuckGo API Error:', error);
    throw new Error('Could not retrieve search results from DuckDuckGo.');
  }
};


export const searchSerper = async (query: string, options: SearchOptions): Promise<SearchResult[]> => {
  if (!SERPER_API_KEY) {
    throw new Error('Serper API key is not configured. Please set `process.env.SERPER_API_KEY`.');
  }

  const finalQuery = buildQuery(query, options);
  const body: { q: string, tbs?: string, safe?: boolean } = { 
    q: finalQuery,
    safe: options.safeSearch
  };

  if (options.dateRange) {
    body.tbs = `qdr:${options.dateRange}`;
  }

  try {
    const response = await fetch(SERPER_API_URL, {
      method: 'POST',
      headers: {
        'X-API-KEY': SERPER_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Serper API responded with status: ${response.status}`);
    }

    const data = await response.json();
    return normalizeSerperResults(data);
  } catch (error) {
    console.error('Serper API Error:', error);
    throw new Error('Could not retrieve search results from Serper.');
  }
};

export const searchSerperImages = async (query: string, options: SearchOptions): Promise<ImageResult[]> => {
  if (!SERPER_API_KEY) {
    throw new Error('Serper API key is not configured.');
  }
  try {
    const response = await fetch(SERPER_IMAGES_API_URL, {
      method: 'POST',
      headers: {
        'X-API-KEY': SERPER_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ q: query, safe: options.safeSearch }),
    });
    if (!response.ok) throw new Error(`Serper Images API responded with status: ${response.status}`);
    const data = await response.json();
    return normalizeSerperImageResults(data);
  } catch (error) {
    console.error('Serper Images API Error:', error);
    throw new Error('Could not retrieve image results from Serper.');
  }
};

export const searchSerperNews = async (query: string, options: SearchOptions): Promise<NewsResult[]> => {
    if (!SERPER_API_KEY) {
        throw new Error('Serper API key is not configured.');
    }

    const body: { q: string, tbs?: string, safe?: boolean } = { 
      q: query,
      safe: options.safeSearch,
    };
    if (options.dateRange) {
        body.tbs = `qdr:${options.dateRange}`;
    }

    try {
        const response = await fetch(SERPER_NEWS_API_URL, {
            method: 'POST',
            headers: {
                'X-API-KEY': SERPER_API_KEY,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`Serper News API responded with status: ${response.status}`);
        const data = await response.json();
        return normalizeSerperNewsResults(data);
    } catch (error) {
        console.error('Serper News API Error:', error);
        throw new Error('Could not retrieve news results from Serper.');
    }
};
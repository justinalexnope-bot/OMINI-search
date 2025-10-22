export enum SearchEngine {
  DuckDuckGo = 'duckduckgo',
  Serper = 'serper',
}

export enum SearchType {
  Web = 'web',
  Images = 'images',
  News = 'news',
}

export interface SearchResult {
  title: string;
  link: string;
  snippet: string;
}

export interface ImageResult {
  title: string;
  link: string;
  imageUrl: string;
  source: string;
}

export interface NewsResult {
  title: string;
  link: string;
  snippet: string;
  source: string;
  date: string;
}

export interface SearchOptions {
  dateRange?: string;
  fileType?: string;
  siteSearch?: string;
  safeSearch: boolean;
}

// Raw API response types for type-safe parsing
export interface RawDuckDuckGoResult {
  FirstURL: string;
  Text: string;
  Icon: {
    URL: string;
  };
}

export interface RawSerperResult {
  title: string;
  link: string;
  snippet: string;
  position: number;
}

export interface RawSerperImageResult {
  title: string;
  link: string;
  imageUrl: string;
  source: string;
  position: number;
}

export interface RawSerperNewsResult {
  title: string;
  link: string;
  snippet: string;
  source: string;
  date: string;
  position: number;
}
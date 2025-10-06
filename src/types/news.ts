export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string | null;
  news_site: string;
  published_at: string;
}

export interface NewsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NewsItem[];
}

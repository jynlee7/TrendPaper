export type Topic = 'Data Science' | 'Computer Science' | 'Machine Learning' | 'Biology' | 'Chemistry';

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  citationCount: number;
  trendingVelocity: number;
  abstract: string;
  topic: Topic;
  publishedDate: string;
  sourceUrl: string;
  citationHistory: number[];
}

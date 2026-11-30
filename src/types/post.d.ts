import { ReactNode } from 'react';

export interface Post {
  title: string;
  description: string;
  date: string;
  lastmod?: string;
  author: string;
  slug: string;
  content: ReactNode;
}
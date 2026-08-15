export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
}

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface Blog {
  id: number;

  title: string;
  slug: string;

  excerpt: string;

  category: string;

  publishedAt: string;
  readingTime: string;

  author: BlogAuthor;

  featured: boolean;

  sections: BlogSection[];

  tags: string[];
}
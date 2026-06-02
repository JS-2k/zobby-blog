export interface Category {
  name: string;
  count: number;
}

export interface BlogPost {
  title: string;
  summary: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  signal: string;
  visual: string;
  likes: number;
  comments: number;
}

export interface BriefingSignal {
  topic: string;
  title: string;
}

export interface DigestItem {
  number: string;
  title: string;
  detail: string;
}

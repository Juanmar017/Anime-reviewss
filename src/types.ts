export interface ScoreBreakdown {
  story: number;
  storyComment: string;
  animation: number;
  animationComment: string;
  characters: number;
  charactersComment: string;
  soundtrack: number;
  soundtrackComment: string;
}

export interface UserReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number; // 1 - 10
  date: string;
  title: string;
  content: string;
  likes: number;
  hasSpoiler: boolean;
}

export interface Anime {
  id: string;
  title: string;
  japaneseTitle: string;
  coverImage: string;
  bannerImage: string;
  synopsis: string;
  genres: string[];
  studio: string;
  year: number;
  season: string;
  episodes: number | string;
  status: 'Finalizado' | 'En Emisión' | 'Próximamente';
  overallScore: number;
  breakdown: ScoreBreakdown;
  pros: string[];
  cons: string[];
  verdict: string;
  fullReview: string;
  spoilerSection?: string;
  communityReviews: UserReview[];
  isFeatured?: boolean;
}

export type Genre = 
  | 'Todos'
  | 'Acción'
  | 'Fantasía'
  | 'Shonen'
  | 'Seinen'
  | 'Drama'
  | 'Comedia'
  | 'Romance'
  | 'Ciencia Ficción'
  | 'Misterio'
  | 'Psicológico'
  | 'Slice of Life'
  | 'Isekai'
  | 'Música';

export type SortOption = 'score_desc' | 'score_asc' | 'year_desc' | 'title_asc';

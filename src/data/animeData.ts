import type { Anime } from '../types';
import rawData from './animeData.json';

export const INITIAL_ANIMES: Anime[] = rawData as unknown as Anime[];

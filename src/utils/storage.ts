import type { Anime, UserReview } from '../types';

const FAVORITES_KEY = 'anicritix_favorites';
const USER_REVIEWS_KEY = 'anicritix_user_reviews';
const CUSTOM_ANIMES_KEY = 'anicritix_custom_animes';

export function getFavorites(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error loading favorites:', e);
    return [];
  }
}

export function toggleFavorite(animeId: string): string[] {
  try {
    const current = getFavorites();
    const updated = current.includes(animeId)
      ? current.filter((id) => id !== animeId)
      : [...current, animeId];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error toggling favorite:', e);
    return [];
  }
}

export function isFavorite(animeId: string): boolean {
  return getFavorites().includes(animeId);
}

export function getStoredReviews(animeId: string): UserReview[] {
  try {
    const raw = localStorage.getItem(USER_REVIEWS_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as Record<string, UserReview[]>;
    return all[animeId] || [];
  } catch (e) {
    console.error('Error loading stored reviews:', e);
    return [];
  }
}

export function saveUserReview(
  animeId: string,
  reviewData: Omit<UserReview, 'id' | 'date' | 'likes'>
): UserReview {
  const newReview: UserReview = {
    ...reviewData,
    id: `rev-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    date: new Date().toISOString().split('T')[0],
    likes: 0,
  };

  try {
    const raw = localStorage.getItem(USER_REVIEWS_KEY);
    const all: Record<string, UserReview[]> = raw ? JSON.parse(raw) : {};
    const existing = all[animeId] || [];
    all[animeId] = [newReview, ...existing];
    localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(all));
  } catch (e) {
    console.error('Error saving user review:', e);
  }

  return newReview;
}

export function toggleReviewLike(animeId: string, reviewId: string): number {
  try {
    const raw = localStorage.getItem(USER_REVIEWS_KEY);
    if (!raw) return 0;
    const all: Record<string, UserReview[]> = JSON.parse(raw);
    const list = all[animeId] || [];
    let updatedLikes = 0;
    all[animeId] = list.map((rev) => {
      if (rev.id === reviewId) {
        updatedLikes = rev.likes + 1;
        return { ...rev, likes: updatedLikes };
      }
      return rev;
    });
    localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(all));
    return updatedLikes;
  } catch (e) {
    console.error('Error liking review:', e);
    return 0;
  }
}

export function getCustomAnimes(): Anime[] {
  try {
    const raw = localStorage.getItem(CUSTOM_ANIMES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error loading custom animes:', e);
    return [];
  }
}

export function saveCustomAnime(anime: Anime): Anime[] {
  try {
    const existing = getCustomAnimes();
    const updated = [anime, ...existing];
    localStorage.setItem(CUSTOM_ANIMES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving custom anime:', e);
    return [];
  }
}

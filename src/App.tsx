import React, { useState, useEffect, useMemo } from 'react';
import type { Anime, Genre, SortOption } from './types';
import { INITIAL_ANIMES } from './data/animeData';
import {
  getFavorites,
  toggleFavorite,
  getStoredReviews,
  saveUserReview,
  toggleReviewLike,
  getCustomAnimes,
  saveCustomAnime,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { FilterBar } from './components/FilterBar';
import { AnimeCard } from './components/AnimeCard';
import { AnimeDetailModal } from './components/AnimeDetailModal';
import { NewReviewModal } from './components/NewReviewModal';
import { Footer } from './components/Footer';
import { Heart, SearchX } from 'lucide-react';

export const App: React.FC = () => {
  // Load combined animes: custom user animes + initial curated animes
  const [animes, setAnimes] = useState<Anime[]>(() => {
    const custom = getCustomAnimes();
    const initialList = [...custom, ...INITIAL_ANIMES];

    // Merge any stored community reviews from localStorage
    return initialList.map((item) => {
      const stored = getStoredReviews(item.id);
      if (stored.length > 0) {
        // combine avoiding duplicates
        const existingIds = new Set(item.communityReviews.map((r) => r.id));
        const newReviews = stored.filter((r) => !existingIds.has(r.id));
        return {
          ...item,
          communityReviews: [...newReviews, ...item.communityReviews],
        };
      }
      return item;
    });
  });

  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<Genre>('Todos');
  const [minScore, setMinScore] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('score_desc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Modals state
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [isNewReviewModalOpen, setIsNewReviewModalOpen] = useState(false);

  // Initialize favorites from localStorage
  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  // Update selectedAnime if the anime list changes (e.g. review added)
  useEffect(() => {
    if (selectedAnime) {
      const updated = animes.find((a) => a.id === selectedAnime.id);
      if (updated) setSelectedAnime(updated);
    }
  }, [animes]);

  // Featured anime for the hero banner
  const featuredAnime = useMemo(() => {
    return animes.find((a) => a.isFeatured) || animes[0];
  }, [animes]);

  // Available genres list
  const genresList: Genre[] = [
    'Todos',
    'Acción',
    'Fantasía',
    'Shonen',
    'Seinen',
    'Drama',
    'Comedia',
    'Romance',
    'Ciencia Ficción',
    'Misterio',
    'Psicológico',
    'Slice of Life',
    'Música',
  ];

  // Favorite toggle handler
  const handleToggleFavorite = (animeId: string) => {
    const updated = toggleFavorite(animeId);
    setFavorites(updated);
  };

  // Add new community review to an anime
  const handleAddReview = (
    animeId: string,
    reviewData: {
      author: string;
      rating: number;
      title: string;
      content: string;
      hasSpoiler: boolean;
    }
  ) => {
    const createdReview = saveUserReview(animeId, reviewData);
    setAnimes((prev) =>
      prev.map((anime) => {
        if (anime.id === animeId) {
          return {
            ...anime,
            communityReviews: [createdReview, ...anime.communityReviews],
          };
        }
        return anime;
      })
    );
  };

  // Like a review
  const handleLikeReview = (animeId: string, reviewId: string) => {
    const updatedLikes = toggleReviewLike(animeId, reviewId);
    setAnimes((prev) =>
      prev.map((anime) => {
        if (anime.id === animeId) {
          return {
            ...anime,
            communityReviews: anime.communityReviews.map((rev) => {
              if (rev.id === reviewId) {
                return { ...rev, likes: updatedLikes };
              }
              return rev;
            }),
          };
        }
        return anime;
      })
    );
  };

  // Save brand new anime with review
  const handleSaveCustomAnime = (newAnime: Anime) => {
    saveCustomAnime(newAnime);
    setAnimes((prev) => [newAnime, ...prev]);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedGenre('Todos');
    setMinScore(0);
    setSortBy('score_desc');
    setSearchTerm('');
    setShowFavoritesOnly(false);
  };

  // Filtered & Sorted anime list
  const filteredAnimes = useMemo(() => {
    return animes
      .filter((anime) => {
        // Favorites filter
        if (showFavoritesOnly && !favorites.includes(anime.id)) {
          return false;
        }

        // Genre filter
        if (selectedGenre !== 'Todos' && !anime.genres.includes(selectedGenre)) {
          return false;
        }

        // Min Score filter
        if (minScore > 0 && anime.overallScore < minScore) {
          return false;
        }

        // Search Term filter
        if (searchTerm.trim()) {
          const query = searchTerm.toLowerCase();
          const matchTitle = anime.title.toLowerCase().includes(query);
          const matchJap = anime.japaneseTitle.toLowerCase().includes(query);
          const matchStudio = anime.studio.toLowerCase().includes(query);
          const matchSynopsis = anime.synopsis.toLowerCase().includes(query);
          const matchGenre = anime.genres.some((g) =>
            g.toLowerCase().includes(query)
          );
          return (
            matchTitle || matchJap || matchStudio || matchSynopsis || matchGenre
          );
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'score_desc') return b.overallScore - a.overallScore;
        if (sortBy === 'score_asc') return a.overallScore - b.overallScore;
        if (sortBy === 'year_desc') return b.year - a.year;
        if (sortBy === 'title_asc') return a.title.localeCompare(b.title);
        return 0;
      });
  }, [animes, favorites, showFavoritesOnly, selectedGenre, minScore, searchTerm, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e17] text-slate-100">
      {/* Top Navigation */}
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesOnly={() => setShowFavoritesOnly(!showFavoritesOnly)}
        onOpenNewReviewModal={() => setIsNewReviewModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        
        {/* Hero Spotlight - Shown only if not in favorites filter mode and no active search */}
        {!showFavoritesOnly && !searchTerm && featuredAnime && (
          <div id="destacado">
            <HeroBanner
              anime={featuredAnime}
              onSelectAnime={setSelectedAnime}
              isFavorite={favorites.includes(featuredAnime.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>
        )}

        {/* Catalog / Review Grid Section */}
        <div id="catalogo">
          <FilterBar
            genres={genresList}
            selectedGenre={selectedGenre}
            onSelectGenre={setSelectedGenre}
            minScore={minScore}
            onSelectMinScore={setMinScore}
            sortBy={sortBy}
            onSelectSortBy={setSortBy}
            totalCount={filteredAnimes.length}
            onResetFilters={handleResetFilters}
          />

          {/* Grid of Anime Cards */}
          {filteredAnimes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAnimes.map((anime) => (
                <AnimeCard
                  key={anime.id}
                  anime={anime}
                  onSelectAnime={setSelectedAnime}
                  isFavorite={favorites.includes(anime.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="py-20 text-center flex flex-col items-center justify-center p-8 rounded-3xl bg-[#121826]/60 border border-slate-800">
              {showFavoritesOnly ? (
                <>
                  <div className="w-16 h-16 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-heading">
                    Aún no tienes animes guardados en Favoritos
                  </h3>
                  <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
                    Haz clic en el icono del corazón en cualquier tarjeta o reseña para guardar tus series preferidas y consultarlas rápidamente aquí.
                  </p>
                  <button
                    onClick={() => setShowFavoritesOnly(false)}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-glow transition-colors"
                  >
                    Explorar Todo el Catálogo
                  </button>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 mb-4">
                    <SearchX className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-heading">
                    No se encontraron resultados
                  </h3>
                  <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
                    No hay ningún anime que coincida con los criterios de búsqueda o filtros seleccionados.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-glow transition-colors"
                  >
                    Restablecer Filtros
                  </button>
                </>
              )}
            </div>
          )}
        </div>

      </main>

      {/* Anime Detail Modal */}
      {selectedAnime && (
        <AnimeDetailModal
          anime={selectedAnime}
          onClose={() => setSelectedAnime(null)}
          isFavorite={favorites.includes(selectedAnime.id)}
          onToggleFavorite={handleToggleFavorite}
          onAddReview={handleAddReview}
          onLikeReview={handleLikeReview}
        />
      )}

      {/* New Anime Review Creator Modal */}
      {isNewReviewModalOpen && (
        <NewReviewModal
          onClose={() => setIsNewReviewModalOpen(false)}
          onSaveAnime={handleSaveCustomAnime}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;

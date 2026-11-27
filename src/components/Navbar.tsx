import React from 'react';
import { Search, Heart, PlusCircle, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  onOpenNewReviewModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchTerm,
  onSearchChange,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  onOpenNewReviewModal,
}) => {
  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (showFavoritesOnly) onToggleFavoritesOnly();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 p-0.5 shadow-glow group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0a0e17] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-400 group-hover:text-pink-300 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight font-heading flex items-center gap-1">
                Ani<span className="text-gradient">Critix</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                Críticas de Anime
              </span>
            </div>
          </a>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar por anime, estudio o género..."
                className="w-full bg-[#121826]/90 border border-slate-700/60 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all shadow-inner"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Favorites Toggle */}
            <button
              onClick={onToggleFavoritesOnly}
              className={`relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                showFavoritesOnly
                  ? 'bg-pink-500/20 border-pink-500 text-pink-300 shadow-glow-pink'
                  : 'bg-[#121826] border-slate-700/70 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
              title="Ver animes guardados en favoritos"
            >
              <Heart
                className={`w-4 h-4 ${
                  showFavoritesOnly ? 'fill-pink-400 text-pink-400' : 'text-pink-400'
                }`}
              />
              <span className="hidden sm:inline">Favoritos</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.2 text-[11px] font-bold rounded-full bg-pink-500 text-white leading-none flex items-center justify-center min-w-[18px] h-[18px]">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* New Review CTA */}
            <button
              onClick={onOpenNewReviewModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden xs:inline">Nueva Reseña</span>
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile View */}
        <div className="md:hidden pb-3.5 pt-1">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar por anime, estudio o género..."
              className="w-full bg-[#121826] border border-slate-700/80 rounded-xl pl-10 pr-10 py-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

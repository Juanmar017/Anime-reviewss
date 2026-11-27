import React from 'react';
import type { Anime } from '../types';
import { ScoreBadge } from './ScoreBadge';
import { Heart, BookOpen, Clapperboard, Calendar, MessageSquare } from 'lucide-react';

interface AnimeCardProps {
  anime: Anime;
  onSelectAnime: (anime: Anime) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({
  anime,
  onSelectAnime,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <article className="group flex flex-col bg-[#121826] rounded-2xl overflow-hidden border border-slate-800/80 hover:border-purple-500/50 transition-all duration-300 hover:shadow-glow hover:-translate-y-1">
      {/* Poster Media Box */}
      <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-slate-900 cursor-pointer" onClick={() => onSelectAnime(anime)}>
        <img
          src={anime.coverImage}
          alt={anime.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121826] via-transparent to-black/40 opacity-80" />

        {/* Floating Score Badge */}
        <div className="absolute top-3 left-3 z-10">
          <ScoreBadge score={anime.overallScore} size="sm" />
        </div>

        {/* Floating Favorite Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(anime.id);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-xl backdrop-blur-md border transition-all duration-200 ${
            isFavorite
              ? 'bg-pink-500/30 border-pink-400 text-pink-300 shadow-glow-pink'
              : 'bg-black/50 border-white/20 text-white/80 hover:text-pink-400 hover:bg-black/70'
          }`}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          <Heart
            className={`w-4 h-4 transition-transform ${
              isFavorite ? 'fill-pink-400 text-pink-400 scale-110' : ''
            }`}
          />
        </button>

        {/* Floating Status Tag on Bottom Left */}
        <div className="absolute bottom-2.5 left-3 z-10">
          <span
            className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
              anime.status === 'Finalizado'
                ? 'bg-emerald-500/80 text-emerald-950'
                : 'bg-cyan-500/80 text-cyan-950'
            }`}
          >
            {anime.status}
          </span>
        </div>
      </div>

      {/* Card Information */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
        <div>
          {/* Studio & Year */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400 font-medium mb-1.5">
            <span className="flex items-center gap-1 truncate">
              <Clapperboard className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="truncate">{anime.studio}</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{anime.year}</span>
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelectAnime(anime)}
            className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1 cursor-pointer font-heading"
            title={anime.title}
          >
            {anime.title}
          </h3>
          <p className="text-xs text-slate-400 font-normal line-clamp-1 mb-3">
            {anime.japaneseTitle}
          </p>

          {/* Synopsis Snippet */}
          <p className="text-xs text-slate-300/80 line-clamp-2 leading-relaxed mb-3.5">
            {anime.synopsis}
          </p>

          {/* Genres Badges */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {anime.genres.slice(0, 3).map((g) => (
              <span
                key={g}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60"
              >
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
            <span>{anime.communityReviews.length} reseñas</span>
          </div>

          <button
            onClick={() => onSelectAnime(anime)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-purple-600/30 hover:bg-purple-600 border border-purple-500/40 hover:border-purple-500 transition-all duration-200"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Ver Crítica</span>
          </button>
        </div>
      </div>
    </article>
  );
};

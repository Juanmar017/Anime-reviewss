import React from 'react';
import type { Anime } from '../types';
import { ScoreBadge } from './ScoreBadge';
import { BookOpen, Heart, Flame, Calendar, Tv, Clapperboard } from 'lucide-react';

interface HeroBannerProps {
  anime: Anime;
  onSelectAnime: (anime: Anime) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  anime,
  onSelectAnime,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <section className="relative w-full rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl bg-slate-950 mb-12">
      {/* Background Image with Dark Vignette Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={anime.bannerImage}
          alt={anime.title}
          className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Layered overlays for optimal legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e17] via-[#0a0e17]/90 to-transparent lg:w-3/4" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-4xl flex flex-col justify-end min-h-[460px] lg:min-h-[520px]">
        
        {/* Top Tag Badges */}
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-glow-pink">
            <Flame className="w-3.5 h-3.5" />
            Crítica Destacada
          </span>
          <ScoreBadge score={anime.overallScore} size="md" showLabel={true} />
          <span className="text-xs text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60 font-medium">
            {anime.season}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-2 font-heading drop-shadow-md">
          {anime.title}
        </h1>
        <p className="text-sm sm:text-base font-semibold text-purple-300/90 mb-4 font-sans tracking-wide">
          {anime.japaneseTitle}
        </p>

        {/* Quick Meta Row */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 font-medium mb-4">
          <span className="flex items-center gap-1.5">
            <Clapperboard className="w-4 h-4 text-purple-400" />
            {anime.studio}
          </span>
          <span className="flex items-center gap-1.5">
            <Tv className="w-4 h-4 text-cyan-400" />
            {anime.episodes} Episodios
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-amber-400" />
            {anime.year}
          </span>
        </div>

        {/* Synopsis snippet */}
        <p className="text-sm sm:text-base text-slate-300/95 leading-relaxed line-clamp-3 mb-6 max-w-3xl">
          {anime.synopsis}
        </p>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {anime.genres.map((genre) => (
            <span
              key={genre}
              className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-950/40 border border-purple-800/40 text-purple-200"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* CTA Actions */}
        <div className="flex flex-wrap items-center gap-3.5">
          <button
            onClick={() => onSelectAnime(anime)}
            className="flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base shadow-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <BookOpen className="w-5 h-5" />
            Leer Reseña Completa
          </button>

          <button
            onClick={() => onToggleFavorite(anime.id)}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm sm:text-base font-semibold border backdrop-blur-md transition-all duration-200 ${
              isFavorite
                ? 'bg-pink-500/20 border-pink-500 text-pink-300 shadow-glow-pink'
                : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
            }`}
          >
            <Heart
              className={`w-5 h-5 transition-transform ${
                isFavorite ? 'fill-pink-400 text-pink-400 scale-110' : ''
              }`}
            />
            <span>{isFavorite ? 'En tus Favoritos' : 'Guardar en Favoritos'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import type { Genre, SortOption } from '../types';
import { SlidersHorizontal, RotateCcw, ArrowUpDown } from 'lucide-react';

interface FilterBarProps {
  genres: Genre[];
  selectedGenre: Genre;
  onSelectGenre: (genre: Genre) => void;
  minScore: number;
  onSelectMinScore: (score: number) => void;
  sortBy: SortOption;
  onSelectSortBy: (sort: SortOption) => void;
  totalCount: number;
  onResetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  genres,
  selectedGenre,
  onSelectGenre,
  minScore,
  onSelectMinScore,
  sortBy,
  onSelectSortBy,
  totalCount,
  onResetFilters,
}) => {
  const hasActiveFilters = selectedGenre !== 'Todos' || minScore > 0 || sortBy !== 'score_desc';

  return (
    <div className="w-full space-y-4 mb-8">
      {/* Upper Control Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        
        <div className="flex items-center gap-2 text-slate-300 font-bold text-sm sm:text-base">
          <SlidersHorizontal className="w-4 h-4 text-purple-400" />
          <span>Explorar Catálogo</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-purple-300 border border-slate-700">
            {totalCount} {totalCount === 1 ? 'reseña' : 'reseñas'}
          </span>
        </div>

        {/* Filters Controls Group */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Min Score Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium">Nota mínima:</span>
            <select
              value={minScore}
              onChange={(e) => onSelectMinScore(Number(e.target.value))}
              className="bg-[#121826] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500 font-semibold"
            >
              <option value={0}>Todas las notas</option>
              <option value={9.5}>9.5+ (Obra Maestra)</option>
              <option value={9.0}>9.0+ (Imprescindible)</option>
              <option value={8.5}>8.5+ (Excelente)</option>
              <option value={8.0}>8.0+ (Muy Bueno)</option>
            </select>
          </div>

          {/* Sort By Select */}
          <div className="flex items-center gap-1.5 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => onSelectSortBy(e.target.value as SortOption)}
              className="bg-[#121826] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500 font-semibold"
            >
              <option value="score_desc">Mayor Calificación</option>
              <option value="score_asc">Menor Calificación</option>
              <option value="year_desc">Más Recientes</option>
              <option value="title_asc">Título (A - Z)</option>
            </select>
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-colors"
              title="Restablecer filtros"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {/* Genre Pills Carousel / Horizontal Wrap */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {genres.map((genre) => {
          const isSelected = selectedGenre === genre;
          return (
            <button
              key={genre}
              onClick={() => onSelectGenre(genre)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
                isSelected
                  ? 'bg-purple-600 border-purple-400 text-white shadow-glow scale-105'
                  : 'bg-[#121826]/90 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>
    </div>
  );
};

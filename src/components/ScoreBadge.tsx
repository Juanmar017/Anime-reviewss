import React from 'react';
import { Star } from 'lucide-react';

interface ScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({
  score,
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const getTheme = () => {
    if (score >= 9.5) {
      return {
        bg: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300',
        star: 'fill-emerald-400 text-emerald-400',
        label: 'Obra Maestra',
      };
    }
    if (score >= 9.0) {
      return {
        bg: 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border-purple-500/40 text-purple-300',
        star: 'fill-purple-400 text-purple-400',
        label: 'Imprescindible',
      };
    }
    if (score >= 8.5) {
      return {
        bg: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-300',
        star: 'fill-cyan-400 text-cyan-400',
        label: 'Excelente',
      };
    }
    if (score >= 8.0) {
      return {
        bg: 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border-amber-500/40 text-amber-300',
        star: 'fill-amber-400 text-amber-400',
        label: 'Muy Bueno',
      };
    }
    return {
      bg: 'bg-gradient-to-r from-rose-500/20 to-orange-500/20 border-rose-500/40 text-rose-300',
      star: 'fill-rose-400 text-rose-400',
      label: 'Notable',
    };
  };

  const theme = getTheme();

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-1 gap-1.5',
    lg: 'text-base px-3.5 py-1.5 gap-2 font-bold',
  }[size];

  const starSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  }[size];

  return (
    <div
      className={`inline-flex items-center rounded-full font-bold border backdrop-blur-md shadow-sm ${theme.bg} ${sizeClasses} ${className}`}
    >
      <Star className={`${starSizes} ${theme.star}`} />
      <span>{score.toFixed(1)}</span>
      {showLabel && (
        <span className="hidden sm:inline text-[11px] font-medium opacity-85 ml-1 border-l border-white/20 pl-1.5">
          {theme.label}
        </span>
      )}
    </div>
  );
};

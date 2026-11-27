import React, { useState, useEffect } from 'react';
import type { Anime } from '../types';
import { ScoreBadge } from './ScoreBadge';
import {
  X,
  Heart,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ThumbsUp,
  Send,
  Eye,
  EyeOff,
  Sparkles,
  Clapperboard,
  Calendar,
  Tv,
  MessageSquarePlus,
  Star,
} from 'lucide-react';

interface AnimeDetailModalProps {
  anime: Anime;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddReview: (
    animeId: string,
    reviewData: {
      author: string;
      rating: number;
      title: string;
      content: string;
      hasSpoiler: boolean;
    }
  ) => void;
  onLikeReview: (animeId: string, reviewId: string) => void;
}

export const AnimeDetailModal: React.FC<AnimeDetailModalProps> = ({
  anime,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddReview,
  onLikeReview,
}) => {
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // New review state
  const [authorName, setAuthorName] = useState('');
  const [reviewRating, setReviewRating] = useState(10);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewContent, setReviewContent] = useState('');
  const [reviewHasSpoiler, setReviewHasSpoiler] = useState(false);
  const [formSubmittedSuccess, setFormSubmittedSuccess] = useState(false);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewTitle.trim() || !reviewContent.trim()) {
      return;
    }

    onAddReview(anime.id, {
      author: authorName.trim(),
      rating: reviewRating,
      title: reviewTitle.trim(),
      content: reviewContent.trim(),
      hasSpoiler: reviewHasSpoiler,
    });

    // Reset form
    setAuthorName('');
    setReviewTitle('');
    setReviewContent('');
    setReviewRating(10);
    setReviewHasSpoiler(false);
    setFormSubmittedSuccess(true);
    setTimeout(() => {
      setFormSubmittedSuccess(false);
      setShowReviewForm(false);
    }, 1800);
  };

  const getScoreColor = (score: number) => {
    if (score >= 9.5) return 'from-emerald-500 to-teal-400 text-emerald-400';
    if (score >= 9.0) return 'from-purple-500 to-indigo-400 text-purple-400';
    if (score >= 8.5) return 'from-cyan-500 to-blue-400 text-cyan-400';
    if (score >= 8.0) return 'from-amber-500 to-yellow-400 text-amber-400';
    return 'from-rose-500 to-orange-400 text-rose-400';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      {/* Click outside to dismiss backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div
        className="relative w-full max-w-4xl bg-[#0f1420] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl my-auto z-10 text-slate-100 max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Sticky Header Action Buttons */}
        <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
          <button
            onClick={() => onToggleFavorite(anime.id)}
            className={`p-2.5 rounded-full backdrop-blur-md border transition-all duration-200 ${
              isFavorite
                ? 'bg-pink-500/30 border-pink-400 text-pink-300 shadow-glow-pink'
                : 'bg-black/60 border-white/20 text-white/80 hover:text-pink-400 hover:bg-black/80'
            }`}
            title={isFavorite ? 'En favoritos' : 'Añadir a favoritos'}
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-pink-400 text-pink-400' : ''}`}
            />
          </button>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/60 border border-white/20 text-white/80 hover:text-white hover:bg-black/80 transition-colors"
            title="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto custom-scrollbar flex-1">
          {/* Hero Media Banner in Modal */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950">
            <img
              src={anime.bannerImage}
              alt={anime.title}
              className="w-full h-full object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1420] via-[#0f1420]/70 to-transparent" />

            {/* Poster & Main Header Info Overlay */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-4 flex items-end gap-4 sm:gap-6">
              <img
                src={anime.coverImage}
                alt={anime.title}
                className="w-24 sm:w-32 aspect-[3/4] object-cover rounded-2xl border-2 border-purple-500/40 shadow-2xl shrink-0 hidden xs:block"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <ScoreBadge score={anime.overallScore} size="lg" showLabel={true} />
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-900/60 border border-purple-600/40 text-purple-200 font-bold">
                    {anime.status}
                  </span>
                </div>
                <h2
                  id="modal-title"
                  className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight drop-shadow-md"
                >
                  {anime.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-purple-300">
                  {anime.japaneseTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Body Information */}
          <div className="p-4 sm:p-8 space-y-8">
            
            {/* Metadata Chips */}
            <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-2xl bg-[#141b2c] border border-slate-800 text-xs sm:text-sm text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <Clapperboard className="w-4 h-4 text-purple-400" />
                Estudio: <strong className="text-white">{anime.studio}</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5">
                <Tv className="w-4 h-4 text-cyan-400" />
                Episodios: <strong className="text-white">{anime.episodes}</strong>
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                Año: <strong className="text-white">{anime.year}</strong> ({anime.season})
              </span>
            </div>

            {/* Synopsis */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400 mb-2">
                Sinopsis
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {anime.synopsis}
              </p>
            </div>

            {/* Verdict Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-[#161c2d] to-indigo-950/40 border border-purple-500/30 shadow-inner">
              <div className="flex items-center gap-2 text-purple-300 font-black text-sm uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Veredicto AniCritix
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-200 italic leading-relaxed">
                "{anime.verdict}"
              </p>
            </div>

            {/* 4 Pillars Score Breakdown */}
            <div>
              <h3 className="text-lg font-black text-white font-heading mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                Desglose Crítico: Los 4 Pilares
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Historia */}
                <div className="p-4 rounded-2xl bg-[#141b2c] border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        📖 Historia & Narrativa
                      </span>
                      <span className="text-base font-black text-white">
                        {anime.breakdown.story.toFixed(1)} / 10
                      </span>
                    </div>
                    {/* Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full bg-gradient-to-r ${getScoreColor(
                          anime.breakdown.story
                        )} rounded-full`}
                        style={{ width: `${anime.breakdown.story * 10}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    {anime.breakdown.storyComment}
                  </p>
                </div>

                {/* 2. Animación */}
                <div className="p-4 rounded-2xl bg-[#141b2c] border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        🎨 Animación & Sakuga
                      </span>
                      <span className="text-base font-black text-white">
                        {anime.breakdown.animation.toFixed(1)} / 10
                      </span>
                    </div>
                    {/* Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full bg-gradient-to-r ${getScoreColor(
                          anime.breakdown.animation
                        )} rounded-full`}
                        style={{ width: `${anime.breakdown.animation * 10}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    {anime.breakdown.animationComment}
                  </p>
                </div>

                {/* 3. Personajes */}
                <div className="p-4 rounded-2xl bg-[#141b2c] border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        👥 Personajes & Desarrollo
                      </span>
                      <span className="text-base font-black text-white">
                        {anime.breakdown.characters.toFixed(1)} / 10
                      </span>
                    </div>
                    {/* Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full bg-gradient-to-r ${getScoreColor(
                          anime.breakdown.characters
                        )} rounded-full`}
                        style={{ width: `${anime.breakdown.characters * 10}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    {anime.breakdown.charactersComment}
                  </p>
                </div>

                {/* 4. Soundtrack */}
                <div className="p-4 rounded-2xl bg-[#141b2c] border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        🎵 Banda Sonora & Audio
                      </span>
                      <span className="text-base font-black text-white">
                        {anime.breakdown.soundtrack.toFixed(1)} / 10
                      </span>
                    </div>
                    {/* Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full bg-gradient-to-r ${getScoreColor(
                          anime.breakdown.soundtrack
                        )} rounded-full`}
                        style={{ width: `${anime.breakdown.soundtrack * 10}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    {anime.breakdown.soundtrackComment}
                  </p>
                </div>
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pros */}
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
                <h4 className="text-sm font-extrabold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Puntos Fuertes
                </h4>
                <ul className="space-y-2">
                  {anime.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                      <span className="text-emerald-400 font-bold mt-0.5">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                <h4 className="text-sm font-extrabold text-rose-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Puntos Débiles / A Mejorar
                </h4>
                <ul className="space-y-2">
                  {anime.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                      <span className="text-rose-400 font-bold mt-0.5">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Full Written Review */}
            <div>
              <h3 className="text-lg font-black text-white font-heading mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                Análisis Crítico Detallado
              </h3>
              <div className="p-5 rounded-2xl bg-[#141b2c] border border-slate-800 text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                {anime.fullReview}
              </div>
            </div>

            {/* Spoiler Warning Section */}
            {anime.spoilerSection && (
              <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>Sección de Spoilers y Puntos Clave de Trama</span>
                  </div>
                  <button
                    onClick={() => setShowSpoilers(!showSpoilers)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition-colors w-fit"
                  >
                    {showSpoilers ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Ocultar Spoilers</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Revelar Spoilers</span>
                      </>
                    )}
                  </button>
                </div>
                {showSpoilers ? (
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 pt-3 border-t border-amber-500/20 leading-relaxed">
                    {anime.spoilerSection}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    El contenido está oculto para evitar arruinar giros de la trama. Haz clic en "Revelar Spoilers" para leerlo.
                  </p>
                )}
              </div>
            )}

            {/* Community Reviews Section */}
            <div className="pt-6 border-t border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-xl font-black text-white font-heading flex items-center gap-2">
                    <span>Opiniones de la Comunidad</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/40">
                      {anime.communityReviews.length}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparte tu punto de vista o vota por las reseñas más útiles
                  </p>
                </div>

                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-purple-600 hover:bg-purple-500 text-white shadow-glow transition-all"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>{showReviewForm ? 'Cancelar' : 'Escribir Mi Reseña'}</span>
                </button>
              </div>

              {/* Add Review Form */}
              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="p-5 rounded-2xl bg-[#141b2c] border border-purple-500/40 mb-6 space-y-4 animate-fadeIn"
                >
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Escribe tu Crítica para {anime.title}
                  </h4>

                  {formSubmittedSuccess ? (
                    <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      ¡Tu reseña ha sido publicada con éxito!
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Tu Nombre o Alias
                      </label>
                      <input
                        type="text"
                        required
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Ej. OtakuCritic_01"
                        className="w-full bg-[#0a0e17] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Tu Calificación: {reviewRating} / 10
                      </label>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((starVal) => (
                          <button
                            type="button"
                            key={starVal}
                            onClick={() => setReviewRating(starVal)}
                            className="p-1 text-slate-500 hover:text-amber-400 focus:outline-none transition-colors"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                starVal <= reviewRating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-600'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Título de tu Reseña
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="Ej. Una montaña rusa de emociones inolvidable"
                      className="w-full bg-[#0a0e17] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Tu Opinión Detallada
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={reviewContent}
                      onChange={(e) => setReviewContent(e.target.value)}
                      placeholder="Comparte qué te pareció la historia, la animación y qué sensaciones te transmitió..."
                      className="w-full bg-[#0a0e17] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={reviewHasSpoiler}
                        onChange={(e) => setReviewHasSpoiler(e.target.checked)}
                        className="rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-[#0a0e17]"
                      />
                      <span>Contiene Spoilers</span>
                    </label>

                    <button
                      type="submit"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-glow"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Publicar Reseña
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-3.5">
                {anime.communityReviews.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs sm:text-sm">
                    Aún no hay reseñas de la comunidad para este anime. ¡Sé el primero en compartir tu opinión!
                  </div>
                ) : (
                  anime.communityReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#141b2c] border border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center font-bold text-white text-xs">
                            {rev.author.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-white block">
                              {rev.author}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {rev.date}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{rev.rating}/10</span>
                        </div>
                      </div>

                      <h5 className="text-sm font-bold text-slate-200">
                        {rev.title}
                      </h5>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {rev.content}
                      </p>

                      <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                        {rev.hasSpoiler && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                            Advertencia de Spoiler
                          </span>
                        )}

                        <button
                          onClick={() => onLikeReview(anime.id, rev.id)}
                          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-purple-300 transition-colors ml-auto"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>Útil ({rev.likes})</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

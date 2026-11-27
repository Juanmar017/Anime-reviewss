import React, { useState, useEffect } from 'react';
import type { Anime, Genre } from '../types';
import { X, Sparkles, Plus, Image as ImageIcon } from 'lucide-react';

interface NewReviewModalProps {
  onClose: () => void;
  onSaveAnime: (newAnime: Anime) => void;
}

const AVAILABLE_GENRES: Genre[] = [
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
  'Isekai',
  'Música',
];

export const NewReviewModal: React.FC<NewReviewModalProps> = ({
  onClose,
  onSaveAnime,
}) => {
  const [title, setTitle] = useState('');
  const [japaneseTitle, setJapaneseTitle] = useState('');
  const [coverImage, setCoverImage] = useState(
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80'
  );
  const [bannerImage, setBannerImage] = useState(
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80'
  );
  const [synopsis, setSynopsis] = useState('');
  const [studio, setStudio] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [season, setSeason] = useState('2024');
  const [episodes, setEpisodes] = useState<number | string>(12);
  const [status, setStatus] = useState<'Finalizado' | 'En Emisión'>('En Emisión');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Acción', 'Fantasía']);

  // Scores
  const [storyScore, setStoryScore] = useState(9.0);
  const [storyComment, setStoryComment] = useState('Narrativa atractiva con buen ritmo.');
  const [animScore, setAnimScore] = useState(9.2);
  const [animComment, setAnimComment] = useState('Excelente calidad visual en los combates.');
  const [charScore, setCharScore] = useState(8.8);
  const [charComment, setCharComment] = useState('Personajes carismáticos con evolución.');
  const [ostScore, setOstScore] = useState(9.0);
  const [ostComment, setOstComment] = useState('Banda sonora inmersiva y emocionante.');

  const [prosText, setProsText] = useState('Animación espectacular en momentos clave, Dirección artística cautivadora');
  const [consText, setConsText] = useState('Ritmo algo precipitado en el tramo medio');
  const [verdict, setVerdict] = useState('Una propuesta fascinante y muy disfrutable para fans del género.');
  const [fullReview, setFullReview] = useState('');
  const [spoilerSection, setSpoilerSection] = useState('');

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const calculatedOverallScore = Number(
    ((storyScore + animScore + charScore + ostScore) / 4).toFixed(1)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !synopsis.trim() || !studio.trim()) {
      alert('Por favor completa el título, sinopsis y estudio.');
      return;
    }

    const pros = prosText
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    const cons = consText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const newAnime: Anime = {
      id: `custom-${Date.now()}-${title.toLowerCase().replace(/\s+/g, '-')}`,
      title: title.trim(),
      japaneseTitle: japaneseTitle.trim() || title.trim(),
      coverImage: coverImage.trim(),
      bannerImage: bannerImage.trim() || coverImage.trim(),
      synopsis: synopsis.trim(),
      genres: selectedGenres.length > 0 ? selectedGenres : ['Acción'],
      studio: studio.trim(),
      year: Number(year),
      season: season.trim() || `${year}`,
      episodes: episodes,
      status: status,
      overallScore: calculatedOverallScore,
      breakdown: {
        story: Number(storyScore),
        storyComment: storyComment.trim(),
        animation: Number(animScore),
        animationComment: animComment.trim(),
        characters: Number(charScore),
        charactersComment: charComment.trim(),
        soundtrack: Number(ostScore),
        soundtrackComment: ostComment.trim(),
      },
      pros: pros.length > 0 ? pros : ['Gran calidad de producción'],
      cons: cons.length > 0 ? cons : ['Detalles menores en el ritmo'],
      verdict: verdict.trim() || 'Una serie altamente recomendable.',
      fullReview:
        fullReview.trim() ||
        `${title} destaca por su propuesta visual y su mundo cautivador. Un título imprescindible para los amantes de la buena animación.`,
      spoilerSection: spoilerSection.trim() || undefined,
      communityReviews: [],
    };

    onSaveAnime(newAnime);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        className="relative w-full max-w-3xl bg-[#0f1420] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl my-auto z-10 text-slate-100 max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#141b2c]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500 flex items-center justify-center text-purple-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white font-heading">
                Publicar Nueva Reseña de Anime
              </h3>
              <p className="text-xs text-slate-400">
                Añade un nuevo anime y tu análisis completo al catálogo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto custom-scrollbar p-5 sm:p-7 space-y-6 flex-1">
          
          {/* Section: Información Principal */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-purple-400">
              1. Información General del Anime
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Título del Anime *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Solo Leveling"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Título Japonés / Original
                </label>
                <input
                  type="text"
                  value={japaneseTitle}
                  onChange={(e) => setJapaneseTitle(e.target.value)}
                  placeholder="Ej. 俺だけレベルアップな件"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Estudio *
                </label>
                <input
                  type="text"
                  required
                  value={studio}
                  onChange={(e) => setStudio(e.target.value)}
                  placeholder="Ej. A-1 Pictures"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Año
                </label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Temporada
                </label>
                <input
                  type="text"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  placeholder="Invierno 2024"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Episodios
                </label>
                <input
                  type="text"
                  value={episodes}
                  onChange={(e) => setEpisodes(e.target.value)}
                  placeholder="12"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Estado
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'Finalizado' | 'En Emisión')}
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                >
                  <option value="En Emisión">En Emisión</option>
                  <option value="Finalizado">Finalizado</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Géneros (selecciona los aplicables)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_GENRES.map((genre) => {
                  const isSelected = selectedGenres.includes(genre);
                  return (
                    <button
                      type="button"
                      key={genre}
                      onClick={() => toggleGenre(genre)}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
                        isSelected
                          ? 'bg-purple-600 border-purple-400 text-white'
                          : 'bg-[#141b2c] border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {genre}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                  URL Imagen Portada (Póster)
                </label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-pink-400" />
                  URL Banner Horizontal
                </label>
                <input
                  type="url"
                  value={bannerImage}
                  onChange={(e) => setBannerImage(e.target.value)}
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Sinopsis *
              </label>
              <textarea
                required
                rows={3}
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                placeholder="Breve descripción del argumento..."
                className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Section: Los 4 Pilares de Calificación */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-wider text-cyan-400">
                2. Puntuación: Los 4 Pilares
              </h4>
              <div className="text-sm font-black text-white bg-purple-600/30 px-3 py-1 rounded-xl border border-purple-500/40">
                Puntuación Global: <span className="text-purple-300">{calculatedOverallScore} / 10</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Historia */}
              <div className="p-3.5 rounded-xl bg-[#141b2c] border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">📖 Historia:</span>
                  <span className="font-black text-purple-400">{storyScore} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={storyScore}
                  onChange={(e) => setStoryScore(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
                <input
                  type="text"
                  value={storyComment}
                  onChange={(e) => setStoryComment(e.target.value)}
                  placeholder="Comentario sobre la trama..."
                  className="w-full bg-[#0a0e17] border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] text-slate-300"
                />
              </div>

              {/* Animación */}
              <div className="p-3.5 rounded-xl bg-[#141b2c] border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">🎨 Animación:</span>
                  <span className="font-black text-cyan-400">{animScore} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={animScore}
                  onChange={(e) => setAnimScore(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
                <input
                  type="text"
                  value={animComment}
                  onChange={(e) => setAnimComment(e.target.value)}
                  placeholder="Comentario sobre el sakuga..."
                  className="w-full bg-[#0a0e17] border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] text-slate-300"
                />
              </div>

              {/* Personajes */}
              <div className="p-3.5 rounded-xl bg-[#141b2c] border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">👥 Personajes:</span>
                  <span className="font-black text-pink-400">{charScore} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={charScore}
                  onChange={(e) => setCharScore(Number(e.target.value))}
                  className="w-full accent-pink-500"
                />
                <input
                  type="text"
                  value={charComment}
                  onChange={(e) => setCharComment(e.target.value)}
                  placeholder="Comentario sobre el elenco..."
                  className="w-full bg-[#0a0e17] border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] text-slate-300"
                />
              </div>

              {/* Soundtrack */}
              <div className="p-3.5 rounded-xl bg-[#141b2c] border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">🎵 Banda Sonora:</span>
                  <span className="font-black text-amber-400">{ostScore} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.1"
                  value={ostScore}
                  onChange={(e) => setOstScore(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <input
                  type="text"
                  value={ostComment}
                  onChange={(e) => setOstComment(e.target.value)}
                  placeholder="Comentario sobre la música..."
                  className="w-full bg-[#0a0e17] border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] text-slate-300"
                />
              </div>
            </div>
          </div>

          {/* Section: Pros, Contras & Veredicto */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-black uppercase tracking-wider text-pink-400">
              3. Pros, Contras y Crítica Detallada
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Puntos Fuertes (separados por coma)
                </label>
                <input
                  type="text"
                  value={prosText}
                  onChange={(e) => setProsText(e.target.value)}
                  placeholder="Ej. Sakuga dinámico, Protagonista decidido"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Puntos Débiles (separados por coma)
                </label>
                <input
                  type="text"
                  value={consText}
                  onChange={(e) => setConsText(e.target.value)}
                  placeholder="Ej. Secundarios algo planos"
                  className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Veredicto Breve (Cita destacada)
              </label>
              <input
                type="text"
                value={verdict}
                onChange={(e) => setVerdict(e.target.value)}
                placeholder="Ej. Una montaña rusa de adrenalina que cumple con creces."
                className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Análisis Crítico Completo
              </label>
              <textarea
                rows={4}
                value={fullReview}
                onChange={(e) => setFullReview(e.target.value)}
                placeholder="Escribe la reseña detallada del anime..."
                className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Zona de Spoilers (Opcional)
              </label>
              <textarea
                rows={2}
                value={spoilerSection}
                onChange={(e) => setSpoilerSection(e.target.value)}
                placeholder="Detalles confidenciales de la trama que se ocultarán tras el aviso..."
                className="w-full bg-[#141b2c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 shadow-glow transition-all"
            >
              <Plus className="w-4 h-4" />
              Publicar Anime y Reseña
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

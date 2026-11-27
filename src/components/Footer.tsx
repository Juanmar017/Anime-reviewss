import React from 'react';
import { Sparkles, ArrowUp, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-[#070a11] text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 p-0.5 shadow-glow flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight font-heading">
                Ani<span className="text-gradient">Critix</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Plataforma en español para análisis críticos, notas editoriales y reseñas de la comunidad otaku. Evaluamos cada serie en sus 4 pilares: historia, animación, personajes y sonido.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <span>Construido con</span>
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
              <span>para amantes de la animación japonesa</span>
            </div>
          </div>

          {/* Scale Legend */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3 font-heading">
              Escala de Calificación
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span><strong className="text-emerald-300">9.5 - 10.0:</strong> Obra Maestra</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span><strong className="text-purple-300">9.0 - 9.4:</strong> Imprescindible</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span><strong className="text-cyan-300">8.5 - 8.9:</strong> Excelente</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span><strong className="text-amber-300">8.0 - 8.4:</strong> Muy Bueno</span>
              </li>
            </ul>
          </div>

          {/* Navigation & Back to Top */}
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3 font-heading">
                Navegación Rápida
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#catalogo" className="hover:text-purple-300 transition-colors">
                    Explorar Catálogo
                  </a>
                </li>
                <li>
                  <a href="#destacado" className="hover:text-purple-300 transition-colors">
                    Anime Destacado
                  </a>
                </li>
                <li>
                  <span className="text-slate-500">Comunidad y Foros (Próximamente)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors w-fit border border-slate-700 text-xs font-semibold"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Volver arriba</span>
            </button>
          </div>

        </div>

        {/* Bottom Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} AniCritix. Reseñas y críticas independientes.</p>
          <p>
            Todas las imágenes, títulos y marcas pertenecen a sus respectivos estudios (Madhouse, MAPPA, Wit, Trigger, etc.).
          </p>
        </div>
      </div>
    </footer>
  );
};

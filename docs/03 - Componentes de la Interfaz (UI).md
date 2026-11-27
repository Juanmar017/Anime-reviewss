---
title: Catálogo de Componentes de la Interfaz (UI)
tags:
  - ui-components
  - react
  - frontend
  - anicritix
date: 2026-09-12
---

# 🎨 Catálogo de Componentes de la Interfaz (UI)

Esta nota documenta detalladamente cada uno de los 8 componentes desarrollados en `src/components/`, especificando sus propiedades (*Props*), interactividad y diseño visual.

Volver al [[00 - Indice AniCritix]] | Anterior: [[02 - Stack Tecnologico y Dependencias]] | Siguiente: [[04 - Modelo de Datos y Sistema de Calificacion]]

---

## 1. `ScoreBadge.tsx` — Insignia de Calificación Dinámica

- **Ubicación**: `src/components/ScoreBadge.tsx`
- **Función**: Renderizar la nota numérica con una estrella y aplicar una paleta de colores reactiva acorde a la excelencia del anime.

### Lógica de Colores Dinámica
| Rango de Nota | Etiqueta | Esquema de Color |
| :--- | :--- | :--- |
| **9.5 – 10.0** | *Obra Maestra* | Degradado Verde Esmeralda (`from-emerald-500 to-teal-500`) |
| **9.0 – 9.4** | *Imprescindible* | Degradado Púrpura / Índigo (`from-purple-500 to-indigo-500`) |
| **8.5 – 8.9** | *Excelente* | Degradado Cian / Azul Eléctrico (`from-cyan-500 to-blue-500`) |
| **8.0 – 8.4** | *Muy Bueno* | Tono Ámbar / Dorado (`from-amber-500 to-yellow-500`) |
| **< 8.0** | *Notable* | Tono Salmón / Rosa Cálido (`from-rose-500 to-orange-500`) |

---

## 2. `Navbar.tsx` — Barra de Navegación Superior

- **Ubicación**: `src/components/Navbar.tsx`
- **Comportamiento**: `sticky top-0` con fondo translúcido (`backdrop-blur-md` y efecto `.glass-nav`).
- **Funcionalidades**:
  - **Identidad de Marca**: Logotipo AniCritix con resplandor púrpura/rosa.
  - **Buscador en Tiempo Real**: Input reactivo que filtra instantáneamente por nombre, estudio, género o sinopsis. Se adapta tanto a pantallas de escritorio como móviles.
  - **Contador de Favoritos**: Botón con icono de corazón y badge con el número de series guardadas. Permite activar/desactivar la vista "Mis Favoritos".
  - **Botón CTA "Nueva Reseña"**: Despliega el modal de creación de anime.

---

## 3. `HeroBanner.tsx` — Portada Cinematográfica de Temporada

- **Ubicación**: `src/components/HeroBanner.tsx`
- **Anime Representado por Defecto**: *Sousou no Frieren* (Score 9.8).
- **Elementos Clave**:
  - Imagen panorámica de fondo con viñeteado oscuro en degradado (`from-[#0a0e17] via-[#0a0e17]/80 to-transparent`).
  - Badge pulsante de "Crítica Destacada".
  - Metadatos esenciales: Estudio, Temporada, Año y Episodios.
  - Sinopsis introductoria con limitación de líneas (`line-clamp-3`).
  - Botones de acción: *"Leer Reseña Completa"* y *"Guardar en Favoritos"*.

---

## 4. `FilterBar.tsx` — Barra de Control, Filtros y Ordenamiento

- **Ubicación**: `src/components/FilterBar.tsx`
- **Elementos y Controles**:
  - **Carrusel de Chips de Género**: Píldoras con scroll horizontal (*Acción, Fantasía, Shonen, Seinen, Romance, etc.*).
  - **Selector de Nota Mínima**: Menú desplegable (*Todas, 9.5+, 9.0+, 8.5+, 8.0+*).
  - **Selector de Criterio de Ordenación**:
    - Mayor calificación (`score_desc`)
    - Menor calificación (`score_asc`)
    - Más recientes (`year_desc`)
    - Título alfabético (`title_asc`)
  - **Botón "Limpiar"**: Aparece de manera condicional si hay filtros activos para restaurar la vista original.

---

## 5. `AnimeCard.tsx` — Tarjeta Interactiva de Catálogo

- **Ubicación**: `src/components/AnimeCard.tsx`
- **Interacciones Visuales**:
  - Efecto *hover lift* (`-translate-y-1`) y resplandor sutil púrpura (`hover:shadow-glow`).
  - Zoom suave en la imagen de portada (`group-hover:scale-105`).
  - Corazón flotante superior derecho para guardar/quitar de favoritos sin necesidad de abrir la tarjeta (`e.stopPropagation()`).
  - Badge de calificación flotante superior izquierdo.
  - Tag inferior con el estado de emisión (*Finalizado* en verde, *En Emisión* en cian).
  - Contador de reseñas comunitarias y botón *"Ver Crítica"*.

---

## 6. `AnimeDetailModal.tsx` — Modal Cinematográfico de Crítica

- **Ubicación**: `src/components/AnimeDetailModal.tsx`
- **Accesibilidad y Usabilidad**:
  - Cierre mediante tecla `Escape` o clic fuera del contenedor (Light Dismiss).
  - Bloqueo del scroll del body mientras el modal está activo (`overflow: hidden`).
- **Secciones Interiores**:
  1. **Cabecera con Banner & Miniatura**: Título en español, título japonés kanji/romaji y estado.
  2. **Veredicto AniCritix**: Cita editorial destacada.
  3. **Desglose de los 4 Pilares**: Barras de progreso porcentuales y análisis específico para Historia, Animación, Personajes y Música.
  4. **Puntos Fuertes y Débiles**: Grid con viñetas de pros y contras.
  5. **Texto Crítico Extenso**: Ensayo analítico de la serie.
  6. **Zona de Spoilers**: Oculta tras un botón interactivo para salvaguardar la experiencia de nuevos espectadores.
  7. **Comunidad**:
     - Lista de comentarios de usuarios con fecha, puntuación y botón *"Me resultó útil"*.
     - Formulario reactivo para publicar una opinión con estrellas interactivas (1 al 10) que persiste en tiempo real en `localStorage`.

---

## 7. `NewReviewModal.tsx` — Creador de Animes y Reseñas

- **Ubicación**: `src/components/NewReviewModal.tsx`
- **Formulario Completo**:
  - Datos de cabecera: Título, título japonés, estudio, año, temporada, episodios y estado.
  - Selección múltiple de géneros con chips interactivos.
  - URLs de imagen de portada y banner (con imágenes seguras por defecto).
  - Sliders numéricos (1 a 10) para calificar cada uno de los 4 pilares, **calculando la nota global automáticamente**.
  - Puntos fuertes, puntos débiles, veredicto y crítica completa.

---

## 8. `Footer.tsx` — Pie de Página Comunitario

- **Ubicación**: `src/components/Footer.tsx`
- **Contenido**:
  - Misión del portal y créditos.
  - Leyenda y escala de calificación para referencia rápida.
  - Botón de retorno suave hacia la parte superior (`scrollToTop`).
  - Aviso legal sobre los derechos de autor de las productoras.

---

## 🔗 Enlaces Relacionados
- Cómo se estructuran los datos que consumen estos componentes: [[04 - Modelo de Datos y Sistema de Calificacion]]
- Cómo persisten las acciones de estos componentes: [[05 - Persistencia y Estado Local (Storage)]]

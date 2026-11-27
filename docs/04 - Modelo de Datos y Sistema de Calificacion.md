---
title: Modelo de Datos y Sistema de Calificación
tags:
  - data-model
  - typescript
  - anime-reviews
  - anicritix
date: 2026-09-12
---

# 📊 Modelo de Datos y Sistema de Calificación

Esta nota detalla el diseño de las entidades de TypeScript, la filosofía del sistema de evaluación por **4 Pilares** y el catálogo curado inicial incorporado en la plataforma.

Volver al [[00 - Indice AniCritix]] | Anterior: [[03 - Componentes de la Interfaz (UI)]] | Siguiente: [[05 - Persistencia y Estado Local (Storage)]]

---

## 🏛️ La Metodología de los 4 Pilares de Calificación

En lugar de emitir un puntaje subjetivo sin fundamento, AniCritix evalúa cada anime a través de cuatro dimensiones complementarias:

```mermaid
mindmap
  root((AniCritix Evaluation))
    📖 Historia y Narrativa
      Estructura de guion
      Ritmo y giros argumentales
      Construcción de mundo
    🎨 Animación y Sakuga
      Fluidez y coreografía
      Estilo artístico y dirección de arte
      Integración 2D y CGI
    👥 Personajes y Desarrollo
      Evolución psicológica
      Química de grupo
      Antagonistas memorables
    🎵 Banda Sonora y Sonido
      OST y ambientación
      Temas de Opening y Ending
      Efectos y actuación de voz
```

---

## 🏷️ Definiciones de Tipos en TypeScript (`src/types.ts`)

```typescript
export interface ScoreBreakdown {
  story: number;
  storyComment: string;
  animation: number;
  animationComment: string;
  characters: number;
  charactersComment: string;
  soundtrack: number;
  soundtrackComment: string;
}

export interface UserReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number; // 1 - 10
  date: string;
  title: string;
  content: string;
  likes: number;
  hasSpoiler: boolean;
}

export interface Anime {
  id: string;
  title: string;
  japaneseTitle: string;
  coverImage: string;
  bannerImage: string;
  synopsis: string;
  genres: string[];
  studio: string;
  year: number;
  season: string;
  episodes: number | string;
  status: 'Finalizado' | 'En Emisión' | 'Próximamente';
  overallScore: number;
  breakdown: ScoreBreakdown;
  pros: string[];
  cons: string[];
  verdict: string;
  fullReview: string;
  spoilerSection?: string;
  communityReviews: UserReview[];
  isFeatured?: boolean;
}

export type Genre = 
  | 'Todos' | 'Acción' | 'Fantasía' | 'Shonen' | 'Seinen' | 'Drama' 
  | 'Comedia' | 'Romance' | 'Ciencia Ficción' | 'Misterio' | 'Psicológico' 
  | 'Slice of Life' | 'Isekai' | 'Música';

export type SortOption = 'score_desc' | 'score_asc' | 'year_desc' | 'title_asc';
```

---

## 📚 Catálogo Curado de Lanzamiento (`src/data/animeData.json`)

El proyecto incluye 10 reseñas profundas de referencia con análisis completos en español:

| Anime | Estudio | Puntuación | Géneros Principales |
| :--- | :--- | :--- | :--- |
| **Sousou no Frieren** | Madhouse | **9.8** *(Obra Maestra)* | Fantasía, Aventura, Drama |
| **Shingeki no Kyojin** | Wit Studio / MAPPA | **9.6** *(Obra Maestra)* | Acción, Misterio, Drama |
| **Steins;Gate** | White Fox | **9.7** *(Obra Maestra)* | Ciencia Ficción, Psicológico, Misterio |
| **Vinland Saga** | Wit Studio / MAPPA | **9.5** *(Obra Maestra)* | Acción, Drama, Seinen |
| **Cyberpunk: Edgerunners** | Studio Trigger | **9.3** *(Imprescindible)* | Acción, Ciencia Ficción, Drama |
| **Bocchi the Rock!** | CloverWorks | **9.2** *(Imprescindible)* | Comedia, Música, Slice of Life |
| **Kaguya-sama: Love is War** | A-1 Pictures | **9.2** *(Imprescindible)* | Comedia, Romance, Psicológico |
| **Jujutsu Kaisen** | MAPPA | **9.1** *(Imprescindible)* | Acción, Sobrenatural, Shonen |
| **Kimetsu no Yaiba** | Ufotable | **8.9** *(Excelente)* | Acción, Fantasía, Shonen |
| **Chainsaw Man** | MAPPA | **8.8** *(Excelente)* | Acción, Sobrenatural, Shonen |

---

## 🔗 Enlaces Relacionados
- Cómo se guardan los animes creados por el usuario: [[05 - Persistencia y Estado Local (Storage)]]
- Cómo se muestran las tarjetas con estos datos: [[03 - Componentes de la Interfaz (UI)]]

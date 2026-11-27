---
title: Persistencia y Estado Local (Storage)
tags:
  - localstorage
  - persistence
  - state-management
  - anicritix
date: 2026-09-12
---

# 💾 Persistencia y Estado Local (Storage)

Esta nota describe la capa de almacenamiento en el navegador desarrollada en `src/utils/storage.ts` que permite a **AniCritix** retener datos entre sesiones de usuario sin necesidad de un servidor de base de datos externo.

Volver al [[00 - Indice AniCritix]] | Anterior: [[04 - Modelo de Datos y Sistema de Calificacion]] | Siguiente: [[06 - Guia de Instalacion y Despliegue]]

---

## 🔑 Estructura de Claves en `localStorage`

La aplicación utiliza tres claves de almacenamiento independientes y aisladas:

```
localStorage
├── "anicritix_favorites"        --> Array de IDs de animes guardados (string[])
├── "anicritix_user_reviews"     --> Diccionario de reseñas por anime (Record<string, UserReview[]>)
└── "anicritix_custom_animes"    --> Array de animes creados por el usuario (Anime[])
```

---

## ⚙️ Funciones de la API de Almacenamiento (`src/utils/storage.ts`)

### 1. Gestión de Favoritos
- **`getFavorites(): string[]`**: Lee y deserializa la lista de IDs guardados. Si ocurre un fallo de lectura o no existe la clave, devuelve un arreglo vacío `[]`.
- **`toggleFavorite(animeId: string): string[]`**: Alterna la presencia de un ID (si ya está lo remueve, si no está lo añade) y actualiza el almacenamiento atómicamente.
- **`isFavorite(animeId: string): boolean`**: Comprueba si un anime específico está guardado.

### 2. Gestión de Reseñas de la Comunidad
- **`getStoredReviews(animeId: string): UserReview[]`**: Recupera las reseñas locales asociadas a un ID de anime.
- **`saveUserReview(animeId: string, reviewData): UserReview`**:
  - Asigna automáticamente un ID único con timestamp (`rev-${Date.now()}-${random}`).
  - Asigna la fecha actual formateada en ISO (`YYYY-MM-DD`).
  - Inicializa el contador de votos `likes: 0`.
  - Lo inserta al inicio de la lista del anime para visualización inmediata.
- **`toggleReviewLike(animeId: string, reviewId: string): number`**:
  - Incrementa el contador de votos de utilidad para una reseña dada y devuelve el total actualizado.

### 3. Registro de Animes Creados por el Usuario
- **`getCustomAnimes(): Anime[]`**: Devuelve todas las series completas registradas desde el modal de "Nueva Reseña".
- **`saveCustomAnime(anime: Anime): Anime[]`**: Inserta la nueva serie al inicio de la lista y la serializa en JSON.

---

## 🔄 Fusión de Datos al Iniciar la App (`App.tsx`)

Al montarse la aplicación, `App.tsx` ejecuta una sincronización transparente:

```mermaid
sequenceDiagram
    participant B as Navegador (localStorage)
    participant S as storage.ts
    participant A as App.tsx (React State)
    
    A->>S: getCustomAnimes()
    S->>B: Leer "anicritix_custom_animes"
    B-->>S: Lista de animes del usuario
    S-->>A: customAnimes[]
    
    Note over A: Combina customAnimes[] + INITIAL_ANIMES
    
    A->>S: getStoredReviews(animeId)
    S->>B: Leer "anicritix_user_reviews"
    B-->>S: Reseñas locales
    S-->>A: reviews[]
    
    Note over A: Combina reseñas locales con reseñas precargadas
    
    A->>S: getFavorites()
    S->>B: Leer "anicritix_favorites"
    B-->>S: favorites[]
    S-->>A: favorites[]
```

---

## 🛡️ Tolerancia a Fallos
Todas las operaciones de lectura y escritura están envueltas en bloques `try / catch` para proteger la experiencia del usuario en casos donde el almacenamiento del navegador esté restringido (modo incógnito estricto, cuota excedida o JSON corrupto).

---

## 🔗 Enlaces Relacionados
- Cómo se define la estructura de las reseñas y animes: [[04 - Modelo de Datos y Sistema de Calificacion]]
- En qué componentes se refleja este estado: [[03 - Componentes de la Interfaz (UI)]]

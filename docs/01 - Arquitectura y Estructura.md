---
title: Arquitectura y Estructura del Proyecto
tags:
  - arquitectura
  - estructura-carpetas
  - react
  - anicritix
date: 2026-09-12
---

# 🏛️ Arquitectura y Estructura del Proyecto

Esta nota detalla la organización de archivos, la jerarquía de directorios y el flujo de datos unidireccional implementado en **AniCritix**.

Volver al [[00 - Indice AniCritix]] | Siguiente: [[02 - Stack Tecnologico y Dependencias]]

---

## 📂 Árbol de Archivos del Proyecto

```
anime-reviews/
├── docs/                                 # 📚 Documentación para Obsidian
│   ├── 00 - Indice AniCritix.md
│   ├── 01 - Arquitectura y Estructura.md
│   ├── 02 - Stack Tecnologico y Dependencias.md
│   ├── 03 - Componentes de la Interfaz (UI).md
│   ├── 04 - Modelo de Datos y Sistema de Calificacion.md
│   ├── 05 - Persistencia y Estado Local (Storage).md
│   ├── 06 - Guia de Instalacion y Despliegue.md
│   └── 07 - Registro de Decisiones y Pasos Realizados.md
├── public/                               # 🌐 Recursos estáticos directos
├── src/                                  # 💻 Código fuente de la aplicación
│   ├── components/                       # 🧩 Componentes modulares de interfaz
│   │   ├── AnimeCard.tsx                 # Tarjeta de anime con póster y calificación
│   │   ├── AnimeDetailModal.tsx          # Modal inmersivo con análisis completo
│   │   ├── FilterBar.tsx                 # Barra de búsqueda, filtros y ordenamiento
│   │   ├── Footer.tsx                    # Pie de página y leyenda de notas
│   │   ├── HeroBanner.tsx                # Banner del anime destacado
│   │   ├── Navbar.tsx                    # Navegación superior y barra de búsqueda
│   │   ├── NewReviewModal.tsx            # Formulario modal para registrar animes
│   │   └── ScoreBadge.tsx                # Insignia de puntuación con colores dinámicos
│   ├── data/                             # 📊 Datos curados iniciales
│   │   ├── animeData.json                # Archivo JSON con 10 animes detallados
│   │   └── animeData.ts                  # Exportación y tipado de INITIAL_ANIMES
│   ├── utils/                            # ⚙️ Utilidades auxiliares
│   │   └── storage.ts                    # Capa de persistencia en localStorage
│   ├── App.tsx                           # 🧠 Componente raíz y orquestador del estado
│   ├── index.css                         # 🎨 Estilos globales y utilidades Tailwind v4
│   ├── main.tsx                          # 🚀 Punto de entrada del DOM React 18
│   └── types.ts                          # 🏷️ Definiciones de interfaces TypeScript
├── index.html                            # 📄 Plantilla HTML con fuentes web
├── package.json                          # 📦 Manifiesto de dependencias y scripts
├── tsconfig.json                         # ⚙️ Configuración base de TypeScript
├── tsconfig.app.json                     # ⚙️ Configuración estricta para la app
└── vite.config.ts                        # ⚡ Configuración de Vite con Tailwind v4
```

---

## 🔄 Flujo de Datos y Jerarquía de Componentes

La aplicación sigue el patrón unidireccional estándar de React con elevación de estado (*Lifting State Up*) en `App.tsx`:

```mermaid
graph TD
    A[App.tsx - Estado Global] -->|Busqueda y Favoritos| B[Navbar.tsx]
    A -->|Anime Destacado| C[HeroBanner.tsx]
    A -->|Filtros de Género y Nota| D[FilterBar.tsx]
    A -->|Lista Filtrada de Animes| E[AnimeCard.tsx]
    A -->|Anime Seleccionado| F[AnimeDetailModal.tsx]
    A -->|Toggle Modal| G[NewReviewModal.tsx]
    A --> H[Footer.tsx]
    
    F -->|ScoreBadge| SB1[ScoreBadge.tsx]
    E -->|ScoreBadge| SB2[ScoreBadge.tsx]
    C -->|ScoreBadge| SB3[ScoreBadge.tsx]
    
    A <-->|Lectura/Escritura| S[storage.ts - localStorage]
    A <-->|Carga Inicial| DATA[animeData.ts / animeData.json]
```

---

## 🛡️ Principios de Diseño Aplicados

1. **Separación de Responsabilidades**:
   - `types.ts`: Define las entidades de dominio sin dependencias externas.
   - `storage.ts`: Aísla la API del navegador (`localStorage`) para que los componentes de React no interactúen directamente con cadenas de serialización.
   - `components/`: Componentes puros enfocados en la presentación y captura de eventos.
2. **Inmutabilidad y Reactividad**:
   - Todas las mutaciones de listas (añadir una reseña, votar utilidad, registrar anime) producen nuevas copias de estado usando `map`, `filter` y operadores de propagación (`...`).
3. **Persistencia Transparente**:
   - Al guardar en estado de React, se sincroniza inmediatamente con el almacenamiento del navegador, permitiendo recargar la página sin perder favoritos ni reseñas.

---

## 🔗 Enlaces Relacionados
- Para conocer las bibliotecas instaladas: [[02 - Stack Tecnologico y Dependencias]]
- Para explorar los componentes a fondo: [[03 - Componentes de la Interfaz (UI)]]
- Para entender el modelo de entidades: [[04 - Modelo de Datos y Sistema de Calificacion]]

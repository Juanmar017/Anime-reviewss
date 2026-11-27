---
title: Índice Principal AniCritix
tags:
  - anime
  - webdev
  - react
  - obsidian-hub
  - anicritix
date: 2026-09-12
status: completado
---

# ⛩️ AniCritix — Portal de Reseñas y Críticas de Anime

Bienvenido a la documentación oficial del proyecto **AniCritix**, una aplicación web moderna, interactiva y responsiva desarrollada en React, TypeScript y Tailwind CSS, diseñada para la publicación, análisis crítico y catalogación comunitaria de series de animación japonesa.

Esta documentación ha sido estructurada como un **MOC (Map of Content)** para Obsidian, permitiéndote navegar por cada faceta del sistema mediante enlaces bidireccionales (`[[...]]`).

---

## 🗺️ Mapa de Contenidos (MOC)

| Nota | Tema | Descripción |
| :--- | :--- | :--- |
| [[01 - Arquitectura y Estructura]] | Estructura de Carpetas y Flujo | Organización modular del código, responsabilidades y flujo de datos. |
| [[02 - Stack Tecnologico y Dependencias]] | Tecnologías & Configuración | Detalle de Vite, React 18, TypeScript, Tailwind v4 y Lucide. |
| [[03 - Componentes de la Interfaz (UI)]] | Catálogo de Componentes | Desglose de cada componente visual, sus props y su interactividad. |
| [[04 - Modelo de Datos y Sistema de Calificacion]] | Los 4 Pilares & Tipos | Explicación del modelo analítico (Historia, Sakuga, Personajes, OST). |
| [[05 - Persistencia y Estado Local (Storage)]] | Almacenamiento Local | Gestión de favoritos, nuevas reseñas y animes personalizados con `localStorage`. |
| [[06 - Guia de Instalacion y Despliegue]] | Puesta en Marcha | Instrucciones para clonar, instalar dependencias, ejecutar en modo dev y compilar. |
| [[07 - Registro de Decisiones y Pasos Realizados]] | Bitácora de Desarrollo | Cronología de la implementación y solución de retos técnicos. |

---

## 🎯 Resumen Ejecutivo del Proyecto

- **Propósito**: Proveer una plataforma en español con estándares editoriales rigurosos para la crítica de anime, combinando estética anime/gaming moderna con interactividad comunitaria.
- **Diferenciador**: No solo califica con un número global, sino que desglosa cada serie en **4 Pilares Técnicos** con comentarios analíticos especializados, pros, contras y control de spoilers.
- **Independencia de Backend**: Todo el estado interactivo (votos de reseñas, guardado de favoritos y publicación de nuevos animes) funciona en el cliente mediante un motor de persistencia reactivo en `localStorage`.

---

## 🔗 Navegación Rápida
Siguiente sección recomendada: [[01 - Arquitectura y Estructura]]

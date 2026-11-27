---
title: Stack Tecnológico y Dependencias
tags:
  - tech-stack
  - react
  - tailwindcss
  - typescript
  - vite
date: 2026-09-12
---

# ⚡ Stack Tecnológico y Dependencias

Esta nota documenta todas las herramientas, librerías y dependencias utilizadas en **AniCritix**, así como las decisiones técnicas detrás de cada elección.

Volver al [[00 - Indice AniCritix]] | Anterior: [[01 - Arquitectura y Estructura]] | Siguiente: [[03 - Componentes de la Interfaz (UI)]]

---

## 🛠️ Tecnologías Principales

| Tecnología | Versión | Rol en el Proyecto |
| :--- | :--- | :--- |
| **React** | `^19.0.0` / `18.x` | Librería central para la interfaz declarativa y componentes reactivos. |
| **TypeScript** | `~5.7.2` | Tipado estático estricto, interfaces de dominio y prevención de errores en compilación. |
| **Vite** | `^6.2.0` / `v8` | Entorno de desarrollo ultra rápido con Hot Module Replacement (HMR) y bundler Rolldown/ESBuild. |
| **Tailwind CSS** | `^4.0.0` | Motor de estilos utilitarios modernos sin CSS superfluo. |
| **@tailwindcss/vite** | `^4.0.0` | Plugin oficial de Tailwind v4 que elimina la necesidad de PostCSS y procesa estilos en milisegundos. |
| **Lucide React** | `^1.16.0` | Set de iconos SVG consistentes, ligeros y estilizables (estrellas, corazones, badges, etc.). |

---

## 🔬 Justificación de las Decisiones Técnicas

### 1. Vite + React + TypeScript
- **Velocidad de compilación**: El empaquetado de producción de toda la aplicación toma menos de **2.1 segundos**.
- **Tipado Estricto con `verbatimModuleSyntax`**: Garantiza que las importaciones de tipos se declaren explícitamente como `import type { ... }`, optimizando el tree-shaking del bundler.

### 2. Adopción de Tailwind CSS v4 con `@tailwindcss/vite`
- **Sin archivo PostCSS redundante**: A diferencia de Tailwind v3 que requería `postcss.config.js` y `autoprefixer`, Tailwind v4 se integra nativamente en el pipeline de Vite a través de `@tailwindcss/vite`.
- **Importación directa en CSS**: Solo requiere `@import "tailwindcss";` en `src/index.css`.
- **Efectos Neón & Glassmorphism**: Permite crear fácilmente utilidades como `.glass-nav`, `.shadow-glow` y degradados de texto con soporte completo para aceleración por GPU.

### 3. Google Fonts: Outfit & Plus Jakarta Sans
- **Outfit**: Fuente sans-serif geométrica con gran personalidad para títulos (`h1`, `h2`, `h3`, badges), brindando el aspecto característico de plataformas anime/gaming contemporáneas.
- **Plus Jakarta Sans**: Tipografía de lectura óptima en tamaños pequeños para sinopsis, críticas extensas y comentarios de usuarios.

---

## 📄 Archivos de Configuración Clave

### `vite.config.ts`
```typescript
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### `package.json` (Scripts)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

---

## 🔗 Enlaces Relacionados
- Cómo se utilizan estas herramientas en la UI: [[03 - Componentes de la Interfaz (UI)]]
- Cómo ejecutar los comandos de compilación: [[06 - Guia de Instalacion y Despliegue]]

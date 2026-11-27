---
title: Guía de Instalación y Despliegue
tags:
  - deployment
  - setup
  - npm
  - guide
  - anicritix
date: 2026-09-12
---

# 🚀 Guía de Instalación y Despliegue

Esta nota proporciona las instrucciones paso a paso para configurar, ejecutar en modo desarrollo y compilar para producción el proyecto **AniCritix**.

Volver al [[00 - Indice AniCritix]] | Anterior: [[05 - Persistencia y Estado Local (Storage)]] | Siguiente: [[07 - Registro de Decisiones y Pasos Realizados]]

---

## 📋 Prerrequisitos del Entorno

- **Node.js**: Versión `18.0.0` o superior (verificado y probado en Node `v24.18.0`).
- **NPM**: Gestor de paquetes `v10` o `v11` (verificado en npm `11.6.4`).
- **Sistema Operativo**: Compatible con Windows (PowerShell / CMD), macOS o Linux.

---

## 📥 1. Instalación de Dependencias

Navega a la raíz del proyecto y ejecuta la instalación:

```bash
cd anime-reviews
npm install
```

Esto instalará:
- `react` y `react-dom`
- `lucide-react`
- `tailwindcss` y `@tailwindcss/vite`
- `vite` y `@vitejs/plugin-react`
- `typescript`

---

## 💻 2. Ejecución en Modo Desarrollo

Para iniciar el servidor local con recarga rápida en vivo (*Hot Module Replacement*):

```bash
npm run dev
```

Por defecto, Vite levantará el servidor en:
👉 `http://localhost:5173`

Para permitir acceso desde otros dispositivos en tu red local (móvil, tablet), usa:
```bash
npm run dev -- --host
```

---

## 🏗️ 3. Compilación para Producción (*Build*)

Para verificar los tipos y generar el paquete optimizado y minificado:

```bash
npm run build
```

Este comando ejecuta secuencialmente:
1. `tsc -b`: Verificación de tipos TypeScript en todo el proyecto.
2. `vite build`: Empaquetado optimizado mediante Rolldown/ESBuild.

Los archivos resultantes se generarán en la carpeta `dist/`:
- `dist/index.html` (~1.3 kB)
- `dist/assets/index-*.css` (~58 kB, minificado)
- `dist/assets/index-*.js` (~314 kB, minificado)

---

## 👁️ 4. Previsualización del Build de Producción

Para probar localmente el resultado final tal como se comportaría en un servidor web real:

```bash
npm run preview -- --port 5173 --host
```

---

## 🌐 5. Opciones de Despliegue en la Nube

Dado que **AniCritix** es una Single Page Application (SPA) estática optimizada que no depende de Node.js en tiempo de ejecución, se puede desplegar gratuitamente en:

1. **Vercel**: Importar repositorio, Framework Preset: *Vite*, Build Command: `npm run build`, Output Directory: `dist`.
2. **Netlify**: Arrastrar la carpeta `dist` o conectar el repositorio Git.
3. **GitHub Pages**: Desplegar la carpeta `dist` con la acción de GitHub para Vite.
4. **Cloudflare Pages**: Conectar repositorio y configurar salida en `dist`.

---

## ⚠️ Consejos y Solución de Problemas Comunes

> [!TIP]
> **En Windows PowerShell**: Evita encadenar comandos con `&&` ya que PowerShell 5.1 no lo admite por defecto. Utiliza `;` (punto y coma) en su lugar (ejemplo: `npm install; npm run dev`).

> [!NOTE]
> **Puerto 5173 Ocupado**: Si otra aplicación ya está usando el puerto `5173`, Vite seleccionará automáticamente el siguiente puerto libre (`5174`, etc.).

---

## 🔗 Enlaces Relacionados
- Para revisar las versiones exactas de las librerías: [[02 - Stack Tecnologico y Dependencias]]
- Para consultar la bitácora de cómo se construyó paso a paso: [[07 - Registro de Decisiones y Pasos Realizados]]

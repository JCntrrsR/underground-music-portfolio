# underground-music-portfolio

> 🇬🇧 Also available in English: [README.md](./README.md)

Plataforma frontend moderna para un colectivo de música underground chilena, enfocada en descubrimiento musical, interacción comunitaria, colaboración artística y comercio de beats.

## Overview

**underground-music-portfolio** (presentado en la app como **Ritmos de la Calle**) es una aplicación web SPA construida con React + TypeScript para representar y escalar un ecosistema de música urbana.

El proyecto combina:
- un sitio público del colectivo,
- un hub comunitario interactivo,
- flujos de colaboración para artistas,
- y capacidades tipo marketplace para beats y actividad musical digital.

El software aborda un problema común en escenas independientes: la fragmentación entre redes sociales, mensajería, herramientas de eventos y plataformas de venta. Este proyecto centraliza esos flujos en una sola interfaz con identidad visual fuerte y soporte móvil/PWA.

En su estado actual, el repositorio ofrece una implementación frontend sólida, con modelos tipados de dominio y servicios API listos para integrarse con backend.

## Features

- **Experiencia de marca y landing**
  - Hero, narrativa del colectivo e información de contacto.
- **Discografía y reproducción musical**
  - Presentación de tracks e interacciones con reproductor integrado.
- **Módulos sociales y comunidad**
  - Feed social, comentarios y bloques de engagement.
- **Eventos en vivo y comunitarios**
  - Flujos para conciertos, workshops y actividades afines.
- **Autenticación (UI + capa de servicios)**
  - Modal de login/registro y gestión de sesión con persistencia de token.
- **Módulos para artistas/creadores**
  - Perfil de artista, colaboración, recomendaciones y gamificación.
- **Marketplace de beats**
  - Descubrimiento, filtros, likes y compra (estructura funcional).
- **Chat en vivo**
  - Interfaz de mensajería con subida de archivos y actualizaciones optimistas.
- **Internacionalización**
  - Integración con i18next y detección de idioma.
- **Analítica**
  - Helpers para tracking de eventos y page views.
- **SEO**
  - Utilidades para meta tags dinámicos y datos estructurados.
- **Soporte PWA**
  - Manifest, service worker y prompt de instalación.
- **Theming**
  - Interfaz dark-mode-first con preferencia persistente.

## Tech Stack

- **Lenguaje:** TypeScript
- **Framework Frontend:** React 18
- **Build Tool:** Vite 5
- **Estilos:** Tailwind CSS + PostCSS + tokens de diseño
- **Animación/UI Motion:** Framer Motion
- **Íconos:** Lucide React
- **Estado/Utilidades de datos:** React Query (@tanstack/react-query en dependencias)
- **Routing (dependencia disponible):** react-router-dom
- **Internacionalización:** i18next + react-i18next + language detector
- **Notificaciones:** react-hot-toast
- **Gestión SEO/head:** react-helmet-async
- **Integración backend:** servicio API tipado + dependencia Supabase
- **PWA/Offline:** Web App Manifest + service worker personalizado
- **Linting:** ESLint (flat config)

## Architecture

La arquitectura es modular y orientada a componentes:

- `src/App.tsx` coordina el estado global, la composición de vistas y toggles principales.
- `src/components/*` contiene módulos de UI por dominio (auth, chat, marketplace, etc.).
- `src/hooks/*` concentra hooks reutilizables (auth, analytics, observer).
- `src/services/*` encapsula integración externa y sesión:
  - `api.ts`: cliente HTTP y endpoints.
  - `auth.ts`: gestión de estado de autenticación.
- `src/types/*` define modelos de dominio tipados.
- `src/utils/*` incluye helpers transversales (analytics, SEO).
- `public/` almacena recursos PWA y estáticos.

### Notas de arquitectura

- La navegación principal actual usa estado interno en `App.tsx` (no rutas URL completas).
- Muchas vistas ya consumen métodos de servicio, por lo que el frontend está preparado para integración backend.
- Existen áreas con comportamiento scaffold (por ejemplo, comentarios de realtime o URLs placeholder).

## Installation

### Requisitos

- Node.js 18+
- npm 9+

### Pasos

```bash
# 1) Clonar repositorio
git clone <tu-repo-url>
cd underground-music-portfolio

# 2) Instalar dependencias
npm install

# 3) (Opcional) configurar endpoint API
# crear archivo .env con:
# VITE_API_BASE_URL=http://localhost:3001/api

# 4) Iniciar servidor de desarrollo
npm run dev
```

Aplicación disponible normalmente en `http://localhost:5173`.

## Usage

- Abrir la app en el navegador.
- Recorrer secciones principales (hero, proyectos, colectivo, eventos, contacto).
- Usar navegación superior para vistas especializadas:
  - perfil de artista,
  - hub de colaboración,
  - eventos comunitarios,
  - membresías,
  - recomendaciones,
  - gamificación.
- Abrir paneles/modales de autenticación, chat y marketplace.
- Probar capacidades PWA en build de producción.

## Project Structure

```text
underground-music-portfolio/
├─ public/                 # Manifest, service worker y assets estáticos
├─ src/
│  ├─ components/          # Módulos UI por dominio
│  ├─ hooks/               # Hooks reutilizables
│  ├─ i18n/                # Configuración y recursos de traducción
│  ├─ services/            # Cliente API + servicio auth
│  ├─ types/               # Tipos y modelos compartidos
│  ├─ utils/               # Helpers de analytics y SEO
│  ├─ App.tsx              # Orquestación principal
│  └─ main.tsx             # Entry point React
├─ index.html
├─ package.json
├─ tailwind.config.js
├─ vite.config.ts
└─ tsconfig*.json
```

## Development

### Scripts disponibles

```bash
npm run dev      # Levanta servidor Vite
npm run build    # Build de producción
npm run preview  # Previsualización del build
npm run lint     # Linting con ESLint
```

### Flujo recomendado

1. Crear una rama de feature.
2. Mantener componentes por dominio en `src/components/<domain>`.
3. Reutilizar tipos existentes de `src/types`.
4. Centralizar llamadas API en `src/services`.
5. Ejecutar `npm run lint` y `npm run build` antes de PR.

## Roadmap

- Migrar navegación basada en estado interno a ruteo por URL.
- Completar integración backend de todos los endpoints.
- Implementar realtime real para chat/colaboración (WebSocket/Supabase Realtime).
- Completar pipeline de reproducción musical (streaming real, waveform, cola persistente).
- Incrementar cobertura de testing (unit/integration/e2e).
- Mejorar estrategia offline PWA (offline pages, cola persistente de sync).
- Incorporar dashboards por rol (artista, productor, admin).

## License

Este es un **proyecto personal y privado**.

Todos los derechos reservados por el autor. Este repositorio no concede permisos de redistribución pública, uso comercial o creación de obras derivadas sin autorización expresa por escrito.

## Author

Creado y desarrollado por **JootaCee**.

---

## Project Classification

- **Tipo:** Aplicación web (SPA frontend para colectivo/comunidad musical)
- **Madurez actual:** MVP / prototipo avanzado

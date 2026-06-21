# Cinematic Creator Hub

Cinematic Creator Hub is a full-stack cinematic discovery platform built with Astro, Strapi, TypeScript, and PostgreSQL. It gives users a visual-first way to browse film projects, explore genres, discover creators, watch trailers, and consume rich editorial content managed from a headless CMS.

The project exists to solve a common content-platform problem: teams need CMS-managed pages that are fast, SEO-ready, visually polished, and flexible enough for non-developers to publish rich media experiences. Cinematic Creator Hub combines Strapi's structured content modeling with Astro's hybrid rendering model to deliver static detail pages, server-rendered discovery, optimized images, and reusable UI components.

## Features

- **Cinematic Homepage**: Hero feature, featured projects, featured creators, popular genres, recently added projects, and call-to-action sections.
- **Dynamic Project Pages**: Project detail pages generated from Strapi slugs with hero artwork, metadata, creators, trailers, dynamic-zone content, and related projects.
- **Project Listing**: Searchable and filterable project catalog with reusable Netflix-style project cards.
- **Genre Exploration**: Genre listing and genre detail pages powered by Strapi relationships.
- **Creator Profiles**: Creator listing and creator detail pages with associated project grids.
- **Dynamic Zone Rendering**: CMS-managed rich quote, gallery grid, and video embed blocks rendered through Astro components.
- **Astro Image Optimization**: Strapi media assets are rendered with `astro:assets` for optimized output.
- **SSR + SSG Hybrid Rendering**: Static generation for content detail routes and server rendering for discovery/search.
- **Video Trailer Overlay**: React island for interactive trailer playback.
- **Search & Discovery**: `/explore` supports search, genre filtering, sorting, SSR results, and empty states.
- **SEO Metadata**: Layout-level title, description, canonical URL, Open Graph, Twitter card, and social image support.
- **Responsive Dark UI**: Cinematic dark theme using Tailwind CSS 4, reusable UI primitives, hover states, and mobile navigation.
- **Type Safety**: Shared frontend TypeScript models for Strapi responses, media, projects, genres, creators, and dynamic-zone blocks.
- **Service Layer**: Centralized Strapi API access with typed service functions and request timeout handling.

## Architecture Overview

The application is organized around Strapi as the content source, a typed Astro service layer, and reusable frontend components that render CMS data into cinematic pages.

```mermaid
flowchart TD
  A[Strapi 5 CMS] --> B[REST API]
  B --> C[Astro Service Layer]
  C --> D[Typed Data Models]
  D --> E[Astro Pages]
  E --> F[Reusable UI and Domain Components]
  F --> G[Static Pages, SSR Discovery, React Islands]
```

High-level flow:

```text
Strapi CMS
↓
API Layer
↓
Astro Frontend
↓
Dynamic Components
```

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | Astro 6, TypeScript, React Islands |
| Backend | Strapi 5 |
| Database | PostgreSQL |
| Styling | Tailwind CSS 4, global design tokens |
| Rendering | Astro SSG for detail pages, SSR for discovery, Node adapter in standalone mode |
| Deployment Ready Features | SEO metadata, canonical URLs, image optimization, typed service layer, `.gitignore`, build scripts, documentation |

## Project Structure

```text
cinematic-creator-hub/
├── backend/
│   ├── config/
│   │   ├── admin.ts
│   │   ├── api.ts
│   │   ├── database.ts
│   │   ├── middlewares.ts
│   │   ├── plugins.ts
│   │   └── server.ts
│   ├── data/
│   │   ├── data.json
│   │   └── uploads/
│   ├── public/
│   ├── scripts/
│   │   └── seed.js
│   ├── src/
│   │   ├── api/
│   │   │   ├── creator/
│   │   │   ├── genre/
│   │   │   └── project/
│   │   ├── components/
│   │   │   └── media-blocks/
│   │   ├── extensions/
│   │   └── index.ts
│   ├── types/
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── blocks/
│   │   │   ├── creator/
│   │   │   ├── genre/
│   │   │   ├── islands/
│   │   │   ├── layout/
│   │   │   ├── project/
│   │   │   └── ui/
│   │   ├── config/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── creators/
│   │   │   ├── explore/
│   │   │   ├── genres/
│   │   │   ├── projects/
│   │   │   └── index.astro
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   └── utils/
│   ├── astro.config.mjs
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   ├── ARCHITECTURE_AUDIT.md
│   ├── BACKEND_PATH.md
│   ├── FRONTEND_PATH.md
│   ├── GITHUB_READINESS.md
│   ├── IMPLEMENTATION_LOG.md
│   └── PROGRESS.md
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Content Model

### Project

Fields:

- `title`: required string.
- `slug`: required UID generated from title.
- `releaseDate`: optional date.
- `coverImage`: single image media field.
- `genre`: many-to-one relation to Genre.
- `castAndcrew`: many-to-many relation to Creator.
- `pageBuilder`: dynamic zone for rich content blocks.

Relationships:

- A Project belongs to one Genre.
- A Project can have many Creators.
- Project pages use Genre and Creator data for metadata, profile sections, and related content.

### Genre

Fields:

- `name`: required unique string.
- `slug`: required UID generated from name.
- `projects`: one-to-many relation to Project.

Relationships:

- A Genre contains many Projects.
- Genre detail pages render all projects connected to that genre.

### Creator

Fields:

- `name`: required string.
- `biography`: Strapi Blocks field.
- `avatar`: single image media field.
- `projects`: many-to-many relation to Project.

Relationships:

- A Creator can be associated with many Projects.
- Creator detail pages render associated projects.

Current note: Creator routes use creator IDs inside `/creators/[slug]` because the current Creator schema does not yet include a slug field.

### Dynamic Zone Components

Project `pageBuilder` supports:

- `media-blocks.rich-quote`
- `media-blocks.gallery-grid`
- `media-blocks.video-embed`

## Frontend Architecture

### Astro Pages

The `frontend/src/pages` directory defines the application routes. Pages fetch data from the Strapi service layer, prepare view-specific data, and compose reusable components.

### Layouts

`MainLayout.astro` owns:

- Global CSS import.
- Navbar and Footer.
- Document structure.
- SEO metadata.
- Canonical URL.
- Open Graph metadata.
- Twitter card metadata.
- Theme color.

### Components

The component system is split by responsibility:

- `components/ui`: reusable primitives such as Button, Badge, Input, EmptyState, SectionHeading, and Container.
- `components/layout`: Navbar, MobileMenu, and Footer.
- `components/project`: ProjectCard, ProjectGrid, ProjectHero, and ProjectMeta.
- `components/creator`: CreatorCard, CreatorGrid, CreatorHero, and CreatorList.
- `components/genre`: GenreBadge, GenreCard, GenreGrid, and GenreHero.
- `components/blocks`: dynamic-zone renderers for Strapi media blocks.

### Islands

React is used only where interactivity is required:

- `VideoOverlay.tsx`: opens and closes an embedded trailer overlay.
- `SearchBar.tsx` and `FilterPanel.tsx`: reusable interactive form controls available for island-driven filtering patterns.

### Services

`frontend/src/services/strapi.ts` centralizes API access:

- `getProjects()`
- `getProjectBySlug(slug)`
- `getFilteredProjects(genre, search, sort)`
- `getGenres()`
- `getGenreBySlug(slug)`
- `getCreators()`
- `getCreatorById(id)`

The service layer applies explicit Strapi populate parameters, request timeouts, typed responses, and error handling.

### Types

Frontend TypeScript models live in `frontend/src/types`:

- `api.ts`
- `creator.ts`
- `dynamic-zone.ts`
- `genre.ts`
- `media.ts`
- `project.ts`

These types model the Strapi response data consumed by Astro pages and components.

## Dynamic Zone System

Strapi Project pages include a `pageBuilder` dynamic zone. The frontend maps each block type to a dedicated Astro renderer:

- **Rich Quote**: `RichQuoteBlock.astro` renders editorial pull quotes with attribution.
- **Gallery Grid**: `GalleryGridBlock.astro` renders CMS-provided image galleries with responsive grid columns and Astro image optimization.
- **Video Embed**: `VideoEmbedBlock.astro` delegates playback interaction to the `VideoOverlay` React island.

Project detail pages split dynamic-zone content into editorial blocks and video blocks so trailers can appear in a dedicated trailer section while rich content remains in the main story area.

## Routing Strategy

| Route | Purpose | Rendering |
| --- | --- | --- |
| `/` | Homepage with hero, featured shelves, creators, genres, recent projects, and CTA | Server output page using Strapi data |
| `/projects` | Project listing with search and genre filtering | Server output page using query params |
| `/projects/[slug]` | Project detail page generated from Strapi project slugs | SSG via `getStaticPaths()` and `prerender = true` |
| `/genres` | Genre listing | Server output page using Strapi data |
| `/genres/[slug]` | Genre detail page generated from Strapi genre slugs | SSG via `getStaticPaths()` and `prerender = true` |
| `/creators` | Creator listing | Server output page using Strapi data |
| `/creators/[slug]` | Creator detail page generated from Strapi creator IDs | SSG via `getStaticPaths()` and `prerender = true` |
| `/explore` | Search, filter, sort, and discovery experience | SSR with `prerender = false` |

Astro is configured with `output: "server"` and the `@astrojs/node` adapter in standalone mode. This allows the project to combine prerendered detail pages with server-rendered discovery.

## Installation

### Prerequisites

- Node.js compatible with the package constraints:
  - Frontend: Node `>=22.12.0`
  - Backend: Node `>=20.0.0 <=24.x.x`
- npm
- PostgreSQL, or Docker for the included PostgreSQL service.

### Database Setup

The repository includes a PostgreSQL service in `docker-compose.yml`.

```bash
docker compose up -d postgres
```

Default local database settings used by the compose file:

- Host: `localhost`
- Port: `5434`
- Database: `cinematicdb`
- User: `admin`

Use environment variables for passwords and secrets. Do not commit real `.env` files.

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Build the Strapi backend:

```bash
npm run build
```

Optional seed script:

```bash
npm run seed:example
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Build the Astro frontend:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Important: frontend builds prerender static detail pages from Strapi, so the Strapi backend must be reachable through `PUBLIC_STRAPI_URL` during build.

## Environment Variables

Use examples only. Never commit real secrets.

### Frontend

Create `frontend/.env` locally:

```env
PUBLIC_STRAPI_URL=http://localhost:1337
```

### Backend

Create `backend/.env` locally:

```env
HOST=0.0.0.0
PORT=1337

APP_KEYS=replace-with-generated-values
API_TOKEN_SALT=replace-with-generated-value
ADMIN_JWT_SECRET=replace-with-generated-value
TRANSFER_TOKEN_SALT=replace-with-generated-value
ENCRYPTION_KEY=replace-with-generated-value
JWT_SECRET=replace-with-generated-value

DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5434
DATABASE_NAME=cinematicdb
DATABASE_USERNAME=admin
DATABASE_PASSWORD=replace-with-local-password
DATABASE_SSL=false
```

Security note: real Strapi keys, JWT secrets, salts, and database credentials must remain outside git.

## Performance Optimizations

- **Astro Image Optimization**: Strapi media assets are transformed through Astro image handling.
- **Static Generation**: Project, genre, and creator detail pages are prerendered with `getStaticPaths()`.
- **Hybrid Rendering**: `/explore` uses SSR for live search/filter/sort behavior while detail routes remain statically generated.
- **Component Reuse**: Cards, grids, heroes, metadata, headings, and empty states are centralized to reduce duplication.
- **Type Safety**: TypeScript interfaces model CMS data and reduce runtime assumptions.
- **Server-First UI**: Most UI is Astro-rendered HTML with React used only for interactive islands.
- **Explicit API Population**: Strapi queries request the relationships and media needed by each page type.
- **Nullable CMS Guards**: Components gracefully handle missing media, relations, and optional dynamic-zone data.

## Future Improvements

- Add a `slug` field to Creator and migrate creator detail URLs from ID-based routing to stable slugs.
- Build a dedicated renderer for Strapi Blocks biography content.
- Add project synopsis, runtime, language, ratings, featured flags, and trailer metadata to the CMS.
- Add genre cover images instead of deriving genre visuals from related project covers.
- Add editorial homepage curation fields in Strapi.
- Add automated Playwright smoke tests and responsive visual regression coverage.
- Add production image remote patterns for deployed Strapi asset domains.
- Add CI checks for frontend build, backend build, linting, type checks, and secret scanning.
- Replace local demo database credentials with production-grade secret management in deployment environments.

## Documentation

- [Progress](docs/PROGRESS.md)
- [Architecture Audit](docs/ARCHITECTURE_AUDIT.md)
- [Frontend Path](docs/FRONTEND_PATH.md)
- [Backend Path](docs/BACKEND_PATH.md)
- [Implementation Log](docs/IMPLEMENTATION_LOG.md)
- [GitHub Readiness Report](docs/GITHUB_READINESS.md)

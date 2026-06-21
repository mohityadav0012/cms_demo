# Frontend Path

Last updated: 2026-06-19

## 1. Folder Structure

The Astro frontend lives in `frontend/src`.

```text
frontend/src/
├── components/
│   ├── blocks/      # Strapi dynamic-zone block renderers
│   ├── creator/     # Creator cards, grids, and hero
│   ├── genre/       # Genre cards, grids, badges, and hero
│   ├── islands/     # React islands for interactive UI
│   ├── layout/      # Navbar, MobileMenu, Footer
│   ├── project/     # Project cards, grids, hero, metadata
│   └── ui/          # Reusable primitives
├── config/          # Environment variables
├── layouts/         # Main document shell
├── pages/           # Astro file-based routes
├── services/        # Strapi API consumption
├── styles/          # Tailwind entry and global tokens
├── types/           # TypeScript models
└── utils/           # Formatting and image helpers
```

## 2. Design System

The visual system is dark, cinematic, and content-first.

- Primary: `#E50914`
- Background: `#0B0B0B`
- Surface: `#121212`
- Card: `#1A1A1A`
- Text: `#FFFFFF`
- Muted: `#9CA3AF`

Global tokens and common animation helpers are defined in `frontend/src/styles/global.css`.

## 3. Component Hierarchy

Pages compose domain components, and domain components compose UI primitives.

- UI: Button, Badge, Input, EmptyState, SectionHeading, Container.
- Layout: MainLayout wraps Navbar, page slot, and Footer.
- Project: ProjectHero, ProjectMeta, ProjectCard, ProjectGrid.
- Creator: CreatorHero, CreatorCard, CreatorGrid.
- Genre: GenreHero, GenreCard, GenreGrid.
- Blocks: RichQuoteBlock, GalleryGridBlock, VideoEmbedBlock.

## 4. Routing Strategy

Astro file-based routes implement the full information architecture:

- `/`
- `/projects`
- `/projects/[slug]`
- `/genres`
- `/genres/[slug]`
- `/creators`
- `/creators/[slug]`
- `/explore`

Project and genre detail routes use true Strapi slugs. Creator detail currently uses creator IDs in the `[slug]` route because the Creator content type does not yet expose a slug.

## 5. Layout Strategy

`MainLayout.astro` owns document metadata, canonical URLs, Open Graph, Twitter metadata, Navbar, Footer, and the page slot. Pages own only page content and pass title, description, and optional social image.

## 6. UI Architecture

The UI is intentionally server-first. Astro components render the catalog, cards, heroes, filters, and dynamic-zone content. React is reserved for islands that require interaction, such as the video overlay.

## 7. Page Architecture

Homepage sections are reusable shelves:

- ProjectHero for the top feature.
- ProjectGrid for featured and recent projects.
- CreatorGrid for featured creators.
- GenreGrid for genre discovery.

Listing pages use forms with GET parameters so URLs remain shareable. `/explore` is SSR and responds to `search`, `genre`, and `sort`.

## 8. Astro Patterns Used

- Astro file-based routing.
- `getStaticPaths()` for prerendered project, genre, and creator detail pages.
- SSR route for `/explore`.
- `astro:assets` Image optimization for Strapi-hosted images.
- React island hydration with `client:visible`.
- Layout-level SEO metadata.

## 9. Tailwind Strategy

Tailwind CSS 4 is used directly in Astro templates. Repeated visual rules are centralized into components. Global CSS contains only tokens, base reset, shared utilities, and motion accessibility rules.

## 10. Reusable Component Design

Components accept typed props and avoid page-specific assumptions. Grids normalize nullable CMS arrays to empty arrays. Cards handle missing images with cinematic gradient fallbacks.

## 11. Future Improvements

- Add creator slugs to Strapi and migrate creator routing.
- Build a Blocks renderer for Strapi biography content.
- Add project synopsis, runtime, ratings, and trailer metadata to the CMS.
- Add automated visual tests for desktop and mobile.
- Configure production image remote patterns for deployed Strapi assets.

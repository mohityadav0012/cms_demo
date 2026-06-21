# Backend Path

Last updated: 2026-06-19

## 1. Current Strapi Architecture

The backend is a Strapi 5 application in `backend/`. The frontend consumes public collection APIs from:

- `/api/projects`
- `/api/genres`
- `/api/creators`

The frontend base URL comes from `PUBLIC_STRAPI_URL`, falling back to `http://localhost:1337`.

## 2. Content Types

Project:

- `title`
- `slug`
- `releaseDate`
- `coverImage`
- `genre`
- `castAndcrew`
- `pageBuilder`

Genre:

- `name`
- `slug`
- `projects`

Creator:

- `name`
- `biography`
- `avatar`
- `projects`

## 3. Relationships

- Project belongs to one Genre.
- Genre has many Projects.
- Project has many Creators through `castAndcrew`.
- Creator has many Projects.

These relationships power project cards, creator profiles, genre pages, and related project recommendations.

## 4. Dynamic Zone Architecture

Project uses the `pageBuilder` dynamic zone with:

- `media-blocks.video-embed`
- `media-blocks.rich-quote`
- `media-blocks.gallery-grid`

The frontend renders these through block components in `frontend/src/components/blocks`.

## 5. API Consumption Flow

`frontend/src/services/strapi.ts` is the only frontend module that constructs Strapi API URLs. Pages call service functions, then pass typed data into Astro components.

Flow:

1. Page calls a service function.
2. Service fetches Strapi with populate parameters.
3. Response data is typed with frontend TypeScript interfaces.
4. Components render cards, heroes, grids, or blocks.

## 6. Service Layer Design

Current service functions:

- `getProjects()`
- `getProjectBySlug(slug)`
- `getFilteredProjects(genre, search, sort)`
- `getGenres()`
- `getGenreBySlug(slug)`
- `getCreators()`
- `getCreatorById(id)`

The service layer includes a fetch timeout and throws clear errors for failed API responses.

## 7. Type Definitions

Frontend types live in `frontend/src/types`.

- `project.ts`
- `genre.ts`
- `creator.ts`
- `media.ts`
- `dynamic-zone.ts`
- `api.ts`

Types mirror the current CMS schema while allowing nullable media and relation fields because Strapi content may be incomplete during editorial work.

## 8. Image Handling

Images are stored in Strapi media fields. The frontend helper `getImageUrl()` resolves relative Strapi upload URLs into absolute URLs using `STRAPI_URL`.

Astro Image optimization is used for project covers, genre covers, creator images, hero backgrounds, and galleries.

## 9. Future Backend Enhancements

- Add `slug` to Creator.
- Add cover image or key art to Genre.
- Add project synopsis, runtime, language, rating, trailer provider, and featured flags.
- Add editorial fields for homepage curation.
- Add richer biography rendering support.

## 10. CMS Scaling Strategy

As the catalog grows, add indexed fields for search and filtering, introduce editorial collections for shelves, and avoid relying only on `populate=*`. Keep frontend service queries explicit so API payloads stay predictable.

## Frontend Connection Summary

The frontend is server-first. Static detail pages fetch Strapi during build/prerender, while `/explore` fetches Strapi on request. Production must ensure the frontend server can reach the Strapi API and that Astro image remote patterns include the Strapi asset host.

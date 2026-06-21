# Architecture Audit - Cinematic Creator Hub

## 1. Current State
The project has a solid technical foundation with Astro 6 and Strapi 5. The basic data flow is working, and the Dynamic Zone implementation correctly maps Strapi content to Astro components. However, the UI/UX is currently at a "skeleton" stage with many components being empty placeholders.

## 2. Risks
*   **Styling Drift:** CSS is imported at the page level rather than the layout level, which will lead to broken styles on new pages.
*   **Theming Conflicts:** The layout currently uses hardcoded Tailwind classes (`bg-gray-100`) that conflict with the intended dark-theme CSS variables.
*   **Component Bloat:** Without a clear UI library, developers might start hardcoding styles in pages rather than using the (currently empty) UI components.

## 3. Refactor Opportunities
*   **Layout Unification:** Move all global styles and standard head meta to `MainLayout.astro`.
*   **Theme Synchronization:** Align Tailwind 4 theme configuration with CSS variables in `global.css`.
*   **Component Implementation:** Populate the empty UI components with production-grade, accessible code.
*   **Dynamic Zone Mapping:** The `switch` statement in `[slug].astro` could be moved to a utility or a dedicated `PageBuilder` component for better reusability.

## 4. Recommended Folder Structure
The current structure is good but needs better categorization within `components/`:

```
src/components/
├── layout/         # Header, Footer, Navbar
├── ui/             # Primitives (Button, Badge, Input, etc.)
├── project/        # Cards, Grids, Heros for Projects
├── creator/        # Creator profiles and lists
├── genre/          # Genre tags and badges
├── blocks/         # Page Builder components (Dynamic Zone)
└── islands/        # Interactive React components
```

## 5. Recommended Design System (Netflix-inspired)
*   **Background:** `#0B0B0B`
*   **Surface:** `#121212`
*   **Card:** `#1A1A1A`
*   **Primary:** `#E50914` (Netflix Red)
*   **Typography:** Inter or Geist for a modern, cinematic look.
*   **Spacing:** Consistent 4px/8px grid.

## 6. Recommended Component Hierarchy
*   **Atomic:** `Button`, `Badge`, `Input`, `Heading`, `Container`
*   **Molecular:** `ProjectCard`, `CreatorCard`, `GenreBadge`, `SearchBar`
*   **Organismic:** `ProjectGrid`, `Navbar`, `Footer`, `FilterPanel`
*   **Template:** `ProjectHero`, `DynamicZoneRenderer`

## 7. Recommended Navigation Architecture
*   **Global Header:** Sticky, semi-transparent background on scroll, containing Logo, Primary Nav (Home, Explore), and Search.
*   **Global Footer:** Minimalist with category links, social media, and copyright.
*   **Contextual Nav:** Back buttons on detail pages or breadcrumbs.

## 8. Astro & Tailwind Best Practices
*   **Layouts:** Use a single source of truth for the document head.
*   **Components:** Leverage Astro's scoped CSS for component-specific styles when Tailwind is not enough.
*   **Images:** Continue using `astro:assets` but ensure proper `aspect-ratio` is maintained to prevent layout shift.
*   **Islands:** Keep React islands small and focused on interactivity (e.g., search, video players).

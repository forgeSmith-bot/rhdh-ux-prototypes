# RHDH UX Prototypes

## Overview

This repository contains interactive UI prototypes for Red Hat Developer Hub (RHDH) features.
Prototypes are built as static React apps using PatternFly 6 for design validation and stakeholder review.

## Tech Stack

- React 18 + TypeScript
- Vite for build tooling
- PatternFly 6 (`@patternfly/react-core`, `@patternfly/react-table`, `@patternfly/react-icons`)
- `@remixicon/react` for icons in page content
- React Router v6 for navigation
- CSS Modules for component styling

## Project Structure

```
src/
├── main.tsx          # Entry point (PatternFly CSS import)
├── App.tsx           # Top-level routes, masthead, sidebar navigation
├── components/       # Shared UI components
├── pages/            # Page-level components (one per route)
├── hooks/            # Data fetching hooks
└── assets/           # Images and illustrations
public/
└── static-catalog/
    └── entities.json # Mock catalog entity data
```

## Adding a New Prototype

1. Create a new page component under `src/pages/`
2. Add a route in `src/App.tsx`
3. Add a navigation item in the sidebar
4. Use mock data via hooks — never hardcode data arrays in components

## Design Standards

Follow the RHDH UX Designer skill guidance. Key rules:

- **PatternFly 6** components for all UI — use PF6 equivalents of BUI patterns
- **Page layout**: `Page` + `PageSection` with proper header and breadcrumbs
- **Tables**: Include item count in title — "Items (4)"; update with search/filters
- **Empty states**: Illustrated two-column layout (text left, illustration right)
- **Loading states**: Skeleton screens matching the loaded layout — never spinners alone
- **Icons**: `@remixicon/react` for page content icons
- **Styling**: CSS Modules with PatternFly CSS variables — no hardcoded colors
- **Dark theme**: Must work in both light and dark — use PF CSS variables only
- **Navigation**: Title Case for labels; every page gets its own URL route
- **Terminology**: "Member" not "User" in RHDH interfaces
- **Delete actions**: Confirmation modal with "Cancel" + destructive "Delete"
- **Tooltips**: Required on icon-only buttons and truncated text

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Validation

After implementing a prototype:

1. Run `npm run build` to verify the build succeeds
2. Check that all routes render without errors
3. Verify responsive behavior at mobile (375px) and desktop (1280px) widths

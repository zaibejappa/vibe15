# Copilot Instructions for Vibe15

## Project Overview
Vibe15 is a Next.js 16 application with React 19 and TypeScript, styled with Tailwind CSS v4. It's a single-page marketing/portfolio site with a split background design, featuring image galleries and centered content sections.

## Key Architecture Patterns

### App Router Structure
- Uses Next.js App Router (`src/app/`)
- `layout.tsx` defines the root layout with Geist fonts and global CSS imports
- `page.tsx` contains the homepage with a split-screen design (blue/gray backgrounds)
- Path alias configured: `@/*` maps to `./src/*` (see [tsconfig.json](tsconfig.json#L21))

### Styling Approach
- **Tailwind CSS v4** via `@tailwindcss/postcss` for all styling
- Global styles in [src/app/globals.css](src/app/globals.css)
- All component styling uses Tailwind utility classes (no CSS modules currently)
- Example: `className="min-h-screen flex flex-col"` for full-height flex layouts

## Development Workflows

### Running the Project
```bash
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Build for production
npm start        # Run production build
```
- Dev server has hot reload; edit `src/app/page.tsx` to see changes immediately
- Port: 3000 (default Next.js)

### Build Configuration
- No custom Next.js config currently (empty in [next.config.ts](next.config.ts))
- TypeScript strict mode enabled
- Incremental builds enabled for faster rebuild times

## Code Conventions

### Component Structure
- Functional components with React 19 syntax
- Components placed directly in App Router routes (e.g., `page.tsx`)
- Use TypeScript for type safety (strict mode enforced)

### Image Handling
- Static images in `public/` directory (e.g., `pic-left.jpg`, `pic-right.jpg`, `bottom1.jpg`)
- Images referenced via relative paths: `src="/pic-left.jpg"`
- Current approach uses `<img>` tags; consider `next/image` for optimization if performance issues arise

### Layout Patterns
- Two-section split design: top half (1:4:1 left-center-right) and bottom half (3-image gallery)
- Use Flexbox (`flex`, `justify-between`, `items-center`) for layout alignment
- Absolute positioned background divs for split color effect (see [page.tsx](src/app/page.tsx#L13-L18))

### Font System
- Geist Sans and Geist Mono imported from `next/font/google` (see [layout.tsx](src/app/layout.tsx#L5-L8))
- CSS variables injected: `--font-geist-sans`, `--font-geist-mono`
- Applied via `antialiased` class for smooth rendering

## File Organization
```
src/app/
  ├── page.tsx        # Homepage with split-screen design
  ├── layout.tsx      # Root layout wrapper
  └── globals.css     # Global Tailwind styles
public/              # Static assets (images)
```

## Important Notes for AI Agents
- **No external APIs/services**: This is a static marketing site with no backend yet
- **Metadata**: Update [layout.tsx](src/app/layout.tsx#L14-L16) for page title/description
- **Type Safety**: Always define types for props; strict mode is on
- **CSS Precedence**: Tailwind utilities work directly in className; no scoping needed
- **Next.js Features Available**: Font optimization, image optimization, metadata API (use when adding new pages)

## Common Tasks

### Adding a New Page
1. Create `src/app/[pagename]/page.tsx`
2. Export default component with proper TypeScript types
3. Use layout from `layout.tsx` automatically

### Styling Components
- Use Tailwind classes in `className` attribute
- Reference [src/app/globals.css](src/app/globals.css) for global overrides if needed
- No CSS files needed for component-scoped styling

### Updating Images
- Add image files to `public/` directory
- Reference with `src="/filename"` in `<img>` tags
- Consider dimensions for responsive behavior using Tailwind (e.g., `w-40 h-40`)

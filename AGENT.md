# AI Agent Instructions for portfolio-template

## Project Overview

This is a React-based portfolio template using Material-UI (MUI) that allows easy customization through configuration files. The project uses TypeScript and follows a component-based architecture.

## Architecture

### Directory Structure

- `src/model/` - Type definitions and interfaces
  - `AppData.interface.tsx` - Core data model interface
  - `AppData.tsx` - Data model implementation
- `src/config/` - Configuration files
  - `appConfig.json` - Main application configuration
- `src/components/` - Reusable UI components
  - `AppContents.tsx` - Main application container
  - `SectionRenderer.tsx` - Routes different section types
  - `PageItem.tsx` - Default section component
  - `CarouselSection.tsx`/`ImageCarousel.tsx` - Carousel section components
  - `AppHeader.tsx` - Header component
  - `SocialIcons.tsx` - Social media links
  - Tests co-located as `*.test.tsx` files
- `src/themes/` - Theme configuration files
  - Each theme extends MUI's `ThemeOptions`
- `public/` - Static assets and HTML template
- `src/assets/` - Project-specific images and media

### Key Architectural Patterns

- **Data-Driven**: Configuration in `appConfig.json` drives content rendering
- **Component Routing**: `SectionRenderer.tsx` handles different section type rendering
- **Flexible Sections**: `PortfolioSection` objects support either regular items or carousel items
- **Themeable**: MUI theme system allows complete UI customization

## Dependencies

### Core Dependencies

- **React** & **TypeScript**: Use TypeScript for all new files with strict type checking
- **Material-UI (MUI)**: Primary UI component library; prefer MUI components over custom HTML
- **React Testing Library**: Required testing library for all component tests

### Dependency Guidelines

- Prefer built-in browser APIs when possible
- Always check if a dependency already exists before adding new packages
- For UI components, prefer MUI equivalents before adding external libraries
- Keep dependencies up-to-date but test thoroughly after updates

## Code Style

- **TypeScript**: Use TypeScript for all new files; leverage strict typing
- **Naming Conventions**:
  - Variables and functions: `camelCase`
  - Components and classes: `PascalCase`
  - Constants: `UPPER_SNAKE_CASE`
- **Component Patterns**:
  - Functional components with hooks exclusively, no React class components allowed
  - Define TypeScript interfaces for all component props
  - Keep components focused on a single responsibility
- **Styling**:
  - Use MUI's CSS-in-JS system (`sx` prop or `styled` API)
  - Avoid inline styles; leverage theme system for consistency
  - Section IDs in config must be unique
- **Imports**:
  - Use absolute imports with proper path resolution
  - Organize imports: React/external, relative imports
  - Import types/interfaces separately when needed

## Development Commands

- `npm install` - Install project dependencies
- `npm start` - Start development server at http://localhost:3000
- `npm test` - Run test suite in watch mode
- `npm run build` - Create production build

## Testing

### Testing Philosophy

- Write tests for all new components and critical logic
- Tests should verify **behavior**, not implementation details
- Use React Testing Library queries that mirror user interactions (e.g., `getByRole`, `getByLabelText`)
- Avoid testing internal component state; focus on rendered output and user interactions

### Testing Standards

- **File Naming**: Co-locate tests with components as `ComponentName.test.tsx`
- **Library**: Use React Testing Library for component tests
- **Best Practices**:
  - Query by accessible elements (role, label) rather than DOM selectors
  - Avoid assertions on mocked functions; instead assert on rendered output changes
  - Mock external dependencies (API calls, external services) only when necessary
  - Write tests that would fail if behavior breaks (not brittle implementation-detail tests)
- **Coverage Target**: Aim for 80%+ coverage for core components
- **Avoid**:
  - Shallow rendering
  - Testing internal state directly
  - Over-mocking; test real component rendering when possible
  - Assertion on mocked function calls instead of verifying rendered UI changes

### Common Tasks

#### Adding a New Section Type

1. Extend `PortfolioSection` interface in `AppData.interface.tsx`
2. Add type handling and routing in `SectionRenderer.tsx`
3. Create new component in `components/`
4. Add corresponding test file following RTL best practices

#### Adding Theme Support

1. Create new theme file in `src/themes/` extending MUI `ThemeOptions`
2. Export from theme `index.ts`
3. Reference the new theme in `appConfig.json`
4. Test theme application across components

#### Adding Portfolio Content

1. New sections should be added to `appConfig.json` following the `PortfolioSection` interface
2. Images referenced in config should be imported in `components/Images.tsx`
3. Test that section renders correctly with new configuration


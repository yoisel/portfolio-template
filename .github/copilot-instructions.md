# AI Agent Instructions for portfolio-template

## Project Overview
This is a React-based portfolio template using Material-UI (MUI) that allows easy customization through configuration files. The project uses TypeScript and follows a component-based architecture.

## Key Architecture Components

### Data Model & Configuration
- Core data model is defined in `src/model/AppData.interface.tsx`
- Main app configuration lives in `src/config/appConfig.json`
- Site content is structured around `PortfolioSection` objects that can be either:
  - Regular sections with `PortfolioPageItem[]`
  - Carousel sections with `CarouselItem[]`

### Component Structure
- `AppContents.tsx` serves as the main container
- `SectionRenderer.tsx` handles section type routing
- Two main section types:
  - Default sections use `PageItem.tsx`
  - Carousel sections use `CarouselSection.tsx`/`ImageCarousel.tsx`

### Theming
- Theme configurations are in `src/themes/`
- Each theme extends MUI's `ThemeOptions`
- Theme selection is configured in `appConfig.json`

## Development Workflow

### Setup & Running
```bash
npm install
npm start  # Dev mode at http://localhost:3000
npm test   # Run tests
npm run build  # Production build
```

### Key Patterns
1. New sections should be added to `appConfig.json` following the `PortfolioSection` interface
2. Images referenced in config should be imported in `components/Images.tsx`
3. Components use functional style with TypeScript props interfaces
4. Tests are co-located with components (*.test.tsx)

### Project Conventions
- CSS-in-JS using MUI's styling system
- Use TypeScript interfaces for prop definitions
- Tests use React Testing Library
- Prefer functional components with hooks
- Section IDs in config must be unique

## Common Tasks

### Adding a New Section Type
1. Extend `PortfolioSection` interface in `AppData.interface.tsx`
2. Add type handling in `SectionRenderer.tsx`
3. Create new component in `components/`
4. Add corresponding test file

### Adding Theme Support
1. Create new theme file in `src/themes/`
2. Export from `index.ts`
3. Reference in `appConfig.json`

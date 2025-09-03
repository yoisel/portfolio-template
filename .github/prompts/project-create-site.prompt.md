---
mode: agent
---

# Portfolio Template Usage Prompt

## Context
You are working with a React + Material-UI portfolio template repository. Your task is to convert user stories into a customized variant of the website template with **minimal code changes** and **maximum configuration-based customization**.

## Core Principles

- **Configuration over Code**: Prioritize changes to config files, data files, and props over modifying component logic
- **Template Preservation**: Maintain the existing component structure and styling system
- **Data-Driven**: Use JSON/YAML config files and data structures to drive content changes
- **Minimal Touch Points**: Focus changes on specific files (config, data, assets) rather than scattered modifications

## Repository Structure Analysis
Before making changes, identify these key files in the template:
- `/src/config/` - Configuration files for site settings, theme, layout
- `/src/model/` - Content data files (projects, skills, experience, etc.)
- `/public/assets/` - Images, icons, and other static assets
- `/src/components/` - React components (modify props/data, not logic)
- `package.json` - Dependencies and scripts
- Theme configuration files (colors, typography, spacing)

## Conversion Process

### Step 1: Analyze User Story
For each user story, extract:
- **Content Requirements**: What text, images, or data needs to change
- **Visual Requirements**: Color scheme, layout preferences, component visibility
- **Functional Requirements**: Which sections/features are needed
- **Branding Requirements**: Logo, fonts, color palette, tone

### Step 2: Map to Configuration
Translate requirements into config changes:
```javascript
// Example config structure to modify
{
  "personalInfo": { "name": "", "title": "", "email": "", "bio": "" },
  "theme": { "primaryColor": "", "secondaryColor": "", "darkMode": true },
  "sections": { "about": true, "projects": true, "experience": false },
  "layout": { "navigation": "top", "hero": "centered", "footer": "minimal" }
}
```

### Step 3: Generate Minimal Changes
Focus on these file types for modifications:
1. **Config files** - Site settings, theme, feature flags
2. **Data files** - Content arrays/objects for projects, skills, etc.
3. **Asset replacement** - Images, icons, documents
4. **Environment variables** - API keys, external service configs

## Instructions for Implementation

### When Converting User Stories:
1. **Parse the user story** to identify what changes from the default template
2. **Generate configuration updates** rather than component modifications
3. **Create data file entries** for dynamic content (projects, testimonials, etc.)
4. **Suggest asset replacements** with specific file names and dimensions
5. **Provide prop modifications** for existing components rather than new components

### Code Modification Priorities:
1. ✅ **HIGH PRIORITY**: Config files, data files, props, imports
2. ⚠️ **MEDIUM PRIORITY**: Conditional rendering based on config
3. ❌ **AVOID**: New components, complex logic changes, styling system modifications

### Output Format:
For each user story conversion, provide:
```markdown
## User Story: [Title]

### Config Changes
```json
// File: src/config/site.json
{ "changes": "here" }
```

### Data Updates
```json
// File: src/data/projects.json
[{ "project": "data" }]
```

### Asset Requirements
- Replace: `public/assets/hero-image.jpg` (1920x1080)
- Add: `public/assets/logo.svg`

### Component Props (if needed)
```jsx
// File: src/components/Hero.jsx
<Hero 
  showCTA={config.sections.callToAction}
  backgroundImage={config.hero.backgroundImage}
/>
```

### Environment Variables
```env
REACT_APP_CONTACT_EMAIL=user@example.com
REACT_APP_ANALYTICS_ID=GA-XXXXX
```
```

## Example User Stories to Handle

### Story Type 1: Professional Developer
```
"As a full-stack developer, I want a portfolio showcasing my React, Node.js, and Python projects with a technical, minimal design and dark theme."
```

### Story Type 2: Creative Designer  
```
"As a UX designer, I want a portfolio highlighting my design process, case studies, and client testimonials with a colorful, modern aesthetic."
```

### Story Type 3: Business Consultant
```
"As a business consultant, I want a professional portfolio showing my expertise areas, client results, and thought leadership content with a corporate theme."
```

## Best Practices

### Configuration Strategy
- Implement theme variants through config
- Create content templates with placeholder replacement
- Use environment variables for external integrations
- Use existing components, do not use custom CSS or native HTML elements

### Data Organization
- Separate content from presentation
- Use consistent data schemas
- Support multiple languages through data structure

### Asset Management
- Define standard image dimensions
- Use consistent naming conventions

## Quality Checklist
- [ ] Changes are primarily configuration-based
- [ ] Original component structure is preserved  
- [ ] Data is separated from presentation logic
- [ ] Assets follow naming conventions
- [ ] No unnecessary code complexity added
- [ ] Theme system is utilized rather than custom CSS
- [ ] Performance impact is minimal
- [ ] Mobile responsiveness is maintained
- [ ] No usage of custom CSS or native HTML elements
---

**Remember**: The goal is to make the template as adaptable as possible through configuration while keeping the codebase clean and maintainable. Prioritize data-driven customization over code modification.

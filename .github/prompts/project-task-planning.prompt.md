---
description: 'Create a structured implementation plan for a feature request or bug fix.'
---

Create an implementation plan for the given task.

## Codebase Scanning

Before planning, complete these steps:

1. **Scan Relevant Files**: Identify and examine the component structure and related files
   - Related component files (implementation, interfaces, tests)
   - Similar components for patterns and conventions
   - Relevant utility files and shared types

2. **Understand Architecture**: Document how relevant components work
   - Component structure and design patterns
   - How props, state, and styling are handled
   - Integration points in the codebase

3. **Report Findings**:
   - Problem statement: what needs to be built or fixed
   - List relevant files and their purpose
   - Note patterns and conventions found
   - Identify where changes will integrate

## Classify the Task

Determine if the task is a feature request or a bug fix.

### Feature Request

For feature requests, follow instructions from [project-feature.prompt.md](./project-feature.prompt.md). Execute **Analysis & Planning** from that document.

### Bug Fix

For bug fixes, first follow [project-bug-root-cause.prompt.md](./project-bug-root-cause.prompt.md), then use [project-feature.prompt.md](./project-feature.prompt.md). Execute **Analysis & Planning** from the feature prompt.

## Plan Structure

The implementation plan must include:

- **Code Analysis**
  - Relevant files and their purpose
  - Current implementation patterns
  - Integration points for changes

- **Overview**
  - Description of what needs to be built or fixed
  - Diagrams
  - Strategy for implementation

- **Tasks**
  - Numbered, checkbox-format list of steps
  - Each item should use `[ ] Step N - description` format
  - Can be organized into phases if needed

### Task Format

Correct format:
```markdown
## Tasks
[ ] Step 1 - task description
[ ] Step 2 - another task description
[ ] Step 3 - last task description
```

Also acceptable with phases:
```markdown
## Tasks
### Phase 1
[ ] Step 1 - task description
[ ] Step 2 - task description

### Phase 2
[ ] Step 3 - task description
[ ] Step 4 - task description
```

Incorrect format (missing numbering):
```markdown
## Tasks
### Step 1 task description
[ ] subtask
[ ] another subtask
```

### Important Notes

- Keep tasks as a flat list with continuous numbering
- Include validation as the final set of tasks
- Reference validation procedures from [project-validate-code.prompt.md](./project-validate-code.prompt.md) for intermediate checks
- The plan must be self-contained and reference only the context in this document and linked files

## Output

Save the plan to a file called `TASKS.md`. If the file already exists, create a backup named `TASKS.md.bak`(or similar) before overwriting.

Do not execute any steps in the plan. This is planning only—do not generate code.

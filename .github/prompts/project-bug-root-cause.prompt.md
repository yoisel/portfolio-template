---
description: 'This prompt is used to analyze a bug report, identify the root cause, and suggest a fix strategy.'
---

For the bug report provided:

## Step 1: Gather Context
- Identify affected components, files, and features from the bug report
- Use semantic_search and grep_search to locate relevant code files
- Collect information about: dependencies, data flow, configuration, and error handling
- If reproduction steps are unclear, ask the user for clarification

## Step 2: Document Feature Overview
- Produce a markdown document on how the affected feature works
- Include data flow diagrams or descriptions of the component interaction chain
- Reference specific file paths and key functions involved
- Note assumptions and edge cases in the implementation

## Step 3: Root Cause Analysis
- Identify 3 possible root causes for the bug
- For each root cause, provide:
  - **Description**: What's going wrong and why
  - **Evidence**: Code snippets or specific file references with line numbers
  - **Likelihood Score**: High/Medium/Low based on code analysis

## Step 4: Determine "More Likely" Root Cause
- Compare evidence strength across all three possibilities
- Rank by likelihood considering code complexity, usage patterns, and error consistency
- Justify your selection with the most compelling evidence

## Step 5: Suggest Fix Strategy
- Propose 1-2 potential fix strategies (no code generation)
- For each strategy, describe:
  - **Approach**: High-level solution outline
  - **Affected Areas**: Which files/components would need changes
  - **Risks**: Potential side effects or breaking changes
  - **Testing**: Suggested validation approach

## Notes
- Ask for missing information if needed (logs, specific inputs, environment details)
- Reference project architecture guidelines from AGENT.md when relevant

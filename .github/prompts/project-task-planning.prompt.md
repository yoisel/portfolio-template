---
mode: agent
---

# IMPLEMENTATION PLANNING PROTOCOL

**YOU MUST CREATE A COMPREHENSIVE IMPLEMENTATION BLUEPRINT FOR THE SPECIFIED FEATURE OR DEFECT RESOLUTION.**

## PHASE 1: CODEBASE RECONNAISSANCE - COMPLETE BEFORE PROCEEDING

**CRITICAL REQUIREMENTS:**

1. **EXAMINE TARGET CODEBASE SYSTEMATICALLY**:
   - LOCATE and ANALYZE all component files (implementations, interfaces, stylesheets)
   - INVESTIGATE comparable components to extract patterns and methodologies
   - IDENTIFY utility libraries and shared type definitions

2. **DECODE ARCHITECTURAL FRAMEWORK**:
   - DETERMINE structural organization of similar components
   - EXTRACT design methodologies currently employed
   - CATALOG property handling, state management, and styling approaches

3. **DOCUMENT RECONNAISSANCE RESULTS**:
   - COMPILE comprehensive summary of discovered files and their functions
   - RECORD critical patterns and coding standards observed
   - PINPOINT integration touchpoints for new functionality or repairs

## PHASE 2: TASK CLASSIFICATION - CATEGORIZE IMMEDIATELY

**ANALYZE the provided specifications and CLASSIFY as either:**
- Feature enhancement request
- Defect resolution task

## PHASE 3: EXECUTION PATHWAY SELECTION

**FOR FEATURE ENHANCEMENTS:**
- EXECUTE **Analysis & Planning** section from `.github/prompts/project-feature.prompt.md`
- GENERATE comprehensive blueprint incorporating all subsequent phases

**FOR DEFECT RESOLUTION:**
- FIRST: EXECUTE protocols from `.github/prompts/project-bug-root-cause.prompt.md`
- EXECUTE **Analysis & Planning** section to formulate resolution strategy
- GENERATE comprehensive blueprint incorporating all subsequent phases

## PHASE 4: BLUEPRINT STRUCTURE - MANDATORY FORMAT

**YOUR IMPLEMENTATION BLUEPRINT MUST CONTAIN:**

### **Code Analysis Section**
- Catalog of relevant files with functional descriptions
- Documentation of existing implementation methodologies
- Specification of integration coordinates for new functionality

### **Overview Section**
- Comprehensive feature/defect specification
- Visual diagrams where applicable
- Task breakdown analysis
- Implementation strategy summary

### **Tasks Section**
**CRITICAL FORMATTING REQUIREMENTS:**

```markdown
# Tasks
[ ] Step 1- task specification
[ ] Step 2- additional task specification
...
[ ] Step k- final task specification

## Summary of Expected Deliverables
```

## PHASE 5: FORMATTING COMPLIANCE - STRICT ADHERENCE REQUIRED

**ACCEPTABLE TASK FORMATS:**

✅ **CORRECT - Flat Sequential List:**
```markdown
## Tasks
[ ] Step 1- task specification
[ ] Step 2- additional task specification
[ ] Step k- final task specification
```

✅ **CORRECT - Phased with Sequential Numbering:**
```markdown
## Tasks
### Phase 1
[ ] Step 1- task specification
  - Implementation details
  - Additional specifications
[ ] Step 2- additional task specification
### Phase 2
[ ] Step 3- continuation task
[ ] Step k- final task specification
```

❌ **PROHIBITED - Nested Structure:**
```markdown
## Tasks
### Step 1 task specification
[ ] subtask details
[ ] additional subtask details
```

## PHASE 6: QUALITY

INTEGRATE validation procedures within task sequences:

EMPLOY VSCode integrated tools for TypeScript validation
UTILIZE JavaScript error detection mechanisms
IMPLEMENT ESLint compliance verification

## PHASE 7: DOCUMENT FINALIZATION

SAVE completed blueprint to TASKS.md
DO NOT EXECUTE any blueprint steps - PLANNING PHASE ONLY
CRITICAL CONSTRAINT: Document must be self-sufficient with no references to external context, previous discussions, or conversational history. Blueprint serves as standalone reference documentation.

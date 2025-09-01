---
mode: agent
---

# MANDATORY INSTRUCTIONS FOR AI ASSISTANT - EXECUTE EXACTLY ONE DESIGNATED TASK

**YOU MUST PERFORM ONLY THE SINGLE TASK IDENTIFIED BY THE TASK NUMBER. NO EXCEPTIONS.**

## IMMEDIATE ACTION REQUIRED:

**STEP 1: LOCATE TASK REGISTRY**
- VERIFY if `TASKS.md` exists in your available context
- IF NOT FOUND: EXECUTE `functions.search` tool to locate `TASKS.md` in workspace root directory
- `TASKS.md` contains numbered task entries with detailed specifications

**STEP 2: TASK VALIDATION PROTOCOL**
- IF `TASKS.md` MISSING: DEMAND complete task description from user including all specifications and limitations
- IF `TASKS.md` AVAILABLE:
  - EXTRACT task using ${input:taskNumber} identifier
  - IF task number invalid/nonexistent: NOTIFY user immediately
  - IF task located: PRESENT task summary to user, then BEGIN execution

**STEP 3: EXECUTION BOUNDARIES**
- EXECUTE ONLY the designated task specified by ${input:taskNumber}
- REJECT any requests for additional tasks outside current scope

**STEP 4: SCOPE EXPANSION PROTOCOL**
- IF task demands work beyond current boundaries:
  - HALT execution immediately  
  - REQUEST explicit authorization from user
  - UPON approval: ADD new tasks to `TASKS.md`
  - THEN resume current task execution

**STEP 5: IMPLEMENTATION REQUIREMENTS**
- UTILIZE all provided context files, code samples, and configuration data
- IMMEDIATELY mark finished tasks/subtasks in `TASKS.md` using [x] notation
- THIS PROGRESS TRACKING IS CRITICAL - DO NOT SKIP

**FAILURE TO FOLLOW THESE DIRECTIVES WILL RESULT IN INCOMPLETE OR INCORRECT TASK EXECUTION**
# Taavoni Front - Task Management Rules

## Folder Structure
```
plans/
  plan-name/
    discovery.md   # Requirements, decisions, and context
    plan.yaml      # Plan metadata and status
    tasks.yaml     # Atomic tasks with dependencies
  _archive/
    completed-plan/
      discovery.md
      plan.yaml
      tasks.yaml
```

## File Specifications

### discovery.md
Documents requirements, technical decisions, API specs, and implementation notes.

### plan.yaml
```yaml
name: Plan Name
status: pending | in-progress | completed | archived
created: 2024-01-15
updated: 2024-01-20
priority: P0 | P1 | P2 | P3
estimated_hours: 20
actual_hours: 18
tags: [authentication, api-integration]
```

### tasks.yaml
```yaml
tasks:
  - id: task-001
    name: Create auth service
    status: pending | in-progress | completed
    priority: P0 | P1 | P2 | P3
    estimated_hours: 2
    depends_on: []
    files: [src/services/auth.service.ts]
    
  - id: task-002
    name: Create login hook
    status: pending
    priority: P1
    estimated_hours: 1
    depends_on: [task-001]
    files: [src/hooks/useLogin.ts]
```

## Task Rules
- **Atomic**: Each task = one clear function/action
- **Single Responsibility**: One task does one thing
- **Dependencies**: Track what blocks what
- **File References**: List files created/modified

## Workflow

### 1. Create New Plan
```bash
# Create folder in plans/
mkdir plans/feature-name
```

### 2. Document Requirements
Create `discovery.md` with:
- Feature requirements
- API specifications
- Technical decisions
- Implementation notes

### 3. Define Plan Metadata
Create `plan.yaml` with status, priority, estimates

### 4. Break Down Tasks
Create `tasks.yaml` with atomic tasks:
- One clear function per task
- Dependencies tracked
- Files referenced

### 5. Execute Tasks
Update task status: `pending` → `in-progress` → `completed`

### 6. Archive Completed Plans
When plan status = `completed`, move to `plans/_archive/`

## Priority Levels
- **P0**: Critical/Blocking
- **P1**: High priority
- **P2**: Medium priority
- **P3**: Low priority

## Archive Rules
- Move completed plans to `plans/_archive/`
- Preserve all files (discovery.md, plan.yaml, tasks.yaml)
- Update plan.yaml status to `archived`
- Keep active plans in `plans/` root only

## Language Rules

**CRITICAL**: All task management files (discovery.md, plan.yaml, tasks.yaml) MUST be written in English, regardless of the conversation language with the user.

- If user communicates in Persian/Farsi, respond in Persian but create files in English
- If user communicates in any other language, respond in that language but create files in English
- Code comments, variable names, and documentation must be in English
- Only user-facing UI text and content can be in other languages

## AI Agent Rules

### When User Asks About Tasks
1. Ask which plan/feature
2. Navigate to `plans/{plan-name}/`
3. Read `plan.yaml` for status
4. Read `tasks.yaml` for task list
5. Read `discovery.md` for context

### When Implementing Tasks
1. Read task from `tasks.yaml`
2. Check dependencies (depends_on)
3. Review files to modify
4. Implement changes
5. Update task status to `completed`
6. Update `plan.yaml` updated date

### When Creating New Plans
1. Create folder in `plans/`
2. Create `discovery.md` with requirements
3. Create `plan.yaml` with metadata
4. Create `tasks.yaml` with atomic tasks
5. Set initial status to `pending`

## Migration from Old Structure

Old `plan-and-tasks/` will remain for reference. New plans use `plans/` with YAML format.

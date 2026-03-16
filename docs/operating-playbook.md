# Operating Playbook

This project follows the shared project-executor operating pattern.

## File Path Rule

When updating project files in sandboxed runs:

- use relative paths only
- do not use `/home/node/...`
- do not use `/workspace/...`
- do not use `/tmp`

Correct examples:

- `projects/todo-list/state/project.yaml`
- `projects/todo-list/docs/requirements/current.md`
- `projects/todo-list/docs/decision-log.md`

## Current Intended Flow

1. Research clarifies MVP scope.
2. Architect proposes the stack and system shape.
3. Builder implements the MVP.
4. QA validates the MVP.
5. Owner approves release.
6. Operator deploys.

## Current Open Questions

- Frontend stack: plain HTML, React, or another lightweight stack
- Backend/storage: local JSON, sqlite, or simple server store
- Deployment target: this server, static host, or container deployment

## First Recommended Prompt

```text
@bot 进入 research 阶段。
围绕“做一个简易 todo list 小应用并上线”收敛 MVP。
请输出：
- Goal
- In scope
- Out of scope
- Open questions
- Whether architect input is required
输出后更新：
- projects/todo-list/docs/requirements/current.md
- projects/todo-list/docs/decision-log.md
- projects/todo-list/state/project.yaml
```

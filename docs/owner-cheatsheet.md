# Owner Cheatsheet

## Research Start

```text
@bot 进入 research 阶段。围绕 TODO List MVP 做需求澄清和范围收敛，按 Research Output 格式输出。
输出后请只用相对路径更新：
- projects/todo-list/docs/requirements/current.md
- projects/todo-list/docs/decision-log.md
- projects/todo-list/state/project.yaml
不要使用 /home/node、/workspace、/tmp 这类绝对路径。
```

## Architect Start

```text
@bot research 阶段结束。现在进入 architect。基于最新 requirements 和 decision-log，给出 TODO List 的整体结构、技术栈建议、数据模型、API 设计和主要风险，按 Architect Output 格式输出。
输出后请只用相对路径更新：
- projects/todo-list/docs/architecture/current.md
- projects/todo-list/docs/decision-log.md
- projects/todo-list/state/project.yaml
```

## Builder Start

```text
@bot architect 阶段结束。现在进入 builder。基于 requirements、architecture、decision-log 给出 MVP 实施计划，并在执行后按 Builder Output 格式输出。
输出后请只用相对路径更新：
- projects/todo-list/docs/handoffs/builder/current.md
- projects/todo-list/docs/decision-log.md
- projects/todo-list/state/project.yaml
```

## QA Start

```text
@bot builder 当前阶段完成。现在进入 qa。基于 builder handoff、requirements、architecture 执行验证，按 QA Output 格式输出。
输出后请只用相对路径更新：
- projects/todo-list/docs/qa/latest.md
- projects/todo-list/docs/decision-log.md
- projects/todo-list/state/project.yaml
```

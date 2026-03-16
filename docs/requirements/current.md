# TODO List MVP - Requirements (Research)

## Goal
交付一个可上线的简易 TODO List Web 应用 MVP，支持用户创建、查看、更新、完成、删除待办事项，并具备最基础的可用性与部署能力。

## In scope
- 单用户 TODO List MVP。
- Web 端基础界面，桌面端优先，移动端可基本使用。
- 待办事项核心字段：
  - id
  - title
  - description（可选）
  - status（todo / done）
  - createdAt
  - updatedAt
- 核心操作：
  - 新增待办
  - 查看待办列表
  - 标记完成 / 取消完成
  - 编辑待办
  - 删除待办
- 基础列表体验：
  - 已完成 / 未完成区分
  - 简单筛选（all / active / completed）可作为轻量能力保留
  - 固定排序规则，优先保证一致性与可理解性
- 数据持久化：页面刷新后数据不丢失。
- 基础空状态、表单校验与错误提示。
- 基础部署方案，能够上线并访问。

## Out of scope
- 多用户系统。
- 登录、注册、权限管理。
- 协作能力（共享列表、评论、提醒、通知）。
- 标签、优先级、截止日期、子任务、拖拽排序等增强功能。
- 原生 App。
- 复杂搜索、统计分析、实时同步、多端离线同步。
- 生产级监控、审计、后台管理。

## Open questions
- MVP 是否明确为匿名单用户，还是未来会扩展账号体系？
- description 是否保留，还是只保留 title 进一步压缩范围？
- 列表是否必须提供筛选，还是仅做已完成/未完成分组即可？
- 持久化是否允许先采用浏览器本地存储以最快上线？
- 上线目标平台是什么（如 Vercel、Netlify、自托管）？
- 界面语言是仅中文，还是需要中英双语？

## Whether architect input is required
需要。

原因：
- 需要明确采用“纯前端 + 本地持久化”还是“前后端 + 数据库”架构。
- 需要尽快确定技术栈与部署目标，避免 builder 阶段返工。

## Scope convergence recommendation
在缺少更多业务约束的前提下，建议将 TODO List MVP 收敛为：
- 单用户
- 单列表
- title 必填，description 可选
- 支持新增、编辑、完成、删除、列表查看
- 使用最简单可靠的持久化方案
- 优先追求尽快上线，而不是功能完备

## Proposed default assumptions for next phase
若 owner 未补充约束，建议 architect 默认按以下假设推进：
1. 单用户 MVP。
2. 无登录。
3. Web 应用。
4. 优先最小实现成本与最快上线。
5. 持久化允许采用轻量方案，但需保证刷新不丢数据。
6. UI 以简洁可用为主，不追求复杂视觉设计。

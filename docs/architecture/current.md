# TODO List MVP - Architecture

## System shape
建议采用 **单体前端 Web 应用** 作为 MVP 架构：
- 前端：React + TypeScript + Vite
- 样式：Tailwind CSS（或简单 CSS Modules，优先开发效率）
- 状态管理：React 组件状态 + 少量自定义 hooks
- 持久化：浏览器 localStorage
- 部署：静态站点托管（优先 Vercel，其次 Netlify）

整体形态：
- 浏览器加载单页应用
- 应用在客户端完成 TODO 的增删改查
- 数据写入 localStorage，刷新后仍保留
- 无后端、无数据库、无鉴权

选择理由：
- 完全符合单用户、无登录、快速上线的 MVP 目标
- 实现成本最低，builder 与 QA 周期最短
- 部署最简单，风险集中且可控

## Module boundaries

### 1. App shell
职责：
- 页面布局
- 顶部标题 / 基础容器
- 空状态与错误提示承载

建议文件：
- `src/App.tsx`
- `src/layout/*`

### 2. Todo domain module
职责：
- TODO 数据类型定义
- 领域操作封装
- 过滤、排序、校验逻辑

建议文件：
- `src/features/todos/types.ts`
- `src/features/todos/utils.ts`
- `src/features/todos/validators.ts`

### 3. Todo state module
职责：
- 管理 todo 列表状态
- 提供新增、编辑、删除、切换完成状态的方法
- 启动时从 localStorage 读取，变更时持久化

建议文件：
- `src/features/todos/useTodos.ts`
- `src/features/todos/storage.ts`

### 4. Todo UI module
职责：
- 新增表单
- 列表渲染
- 单项编辑
- 筛选切换

建议文件：
- `src/features/todos/components/TodoForm.tsx`
- `src/features/todos/components/TodoList.tsx`
- `src/features/todos/components/TodoItem.tsx`
- `src/features/todos/components/TodoFilters.tsx`

### 5. Shared UI / utilities
职责：
- 通用按钮、输入框、空状态组件
- 时间格式化、id 生成等轻量工具

建议文件：
- `src/components/*`
- `src/lib/*`

## Data model

### Todo
```ts
type TodoStatus = 'todo' | 'done'

type Todo = {
  id: string
  title: string
  description?: string
  status: TodoStatus
  createdAt: string
  updatedAt: string
}
```

### Filter
```ts
type TodoFilter = 'all' | 'active' | 'completed'
```

### Storage key
```ts
const STORAGE_KEY = 'todo-list:mvp'
```

### Data rules
- `title` 必填，去除首尾空格后不能为空
- `description` 可选
- `createdAt` 仅创建时写入
- `updatedAt` 在编辑、完成状态切换时更新
- 默认按 `createdAt` 倒序展示，保证最新项优先可见

## API surface
MVP 推荐 **不建设后端 API**，而是使用前端内部 service 接口，保持未来可演进性。

### Frontend service interface
```ts
interface TodoService {
  list(): Todo[]
  create(input: { title: string; description?: string }): Todo
  update(id: string, patch: { title?: string; description?: string }): Todo
  toggle(id: string): Todo
  remove(id: string): void
}
```

### Optional future HTTP API shape
若后续升级为前后端架构，建议保留如下 REST 风格：
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id`
- `DELETE /api/todos/:id`

请求/响应字段保持与当前 `Todo` 数据模型一致，减少迁移成本。

## Risks

### 1. localStorage 的能力边界
风险：
- 仅适合单用户、单浏览器场景
- 不支持跨设备同步
- 用户清理浏览器数据后会丢失记录

应对：
- 在 README 和产品说明中明确 MVP 限制
- 代码上封装 storage 层，便于未来替换为 API + DB

### 2. 无后端导致的扩展限制
风险：
- 后续接入账号体系、多设备同步时需要架构升级

应对：
- 现在先以 service 接口隔离 UI 与持久化实现
- 保持数据模型稳定，减少迁移成本

### 3. 过度设计风险
风险：
- 若在 MVP 阶段引入后端、数据库、鉴权，会显著拖慢交付

应对：
- 当前阶段明确不引入服务端依赖
- 上线后再根据反馈决定是否升级架构

### 4. 表单与状态细节缺陷
风险：
- 空标题、重复点击、编辑态切换、筛选状态边界容易出错

应对：
- builder 阶段补齐表单校验
- QA 阶段重点验证 CRUD、刷新持久化、筛选与空状态

## Builder handoff summary
- 按“纯前端单页应用 + localStorage 持久化”实现 MVP
- 技术栈建议：React + TypeScript + Vite + Tailwind CSS
- 至少完成以下能力：
  - 新增 todo
  - 编辑 todo
  - 删除 todo
  - 标记完成 / 取消完成
  - 列表展示
  - 筛选（all / active / completed）
  - localStorage 持久化
- 代码结构优先按 `features/todos` 组织，避免把逻辑全部堆进 `App.tsx`
- 为 QA 提供明确验证路径：新增、编辑、完成、删除、刷新后数据保留、空状态展示

## Deployment recommendation
- 首选：Vercel
- 备选：Netlify
- 原因：
  - 静态前端零后端依赖
  - 自动构建与发布简单
  - 预览环境易用

### Build output
- 标准 Vite 构建输出：`dist/`

### Basic deployment flow
1. builder 完成应用
2. QA 通过本地构建与页面验证
3. 连接 Git 仓库到 Vercel
4. 执行自动构建并生成访问地址
5. owner 验收后再决定是否绑定正式域名

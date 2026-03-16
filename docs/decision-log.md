# Decision Log

## 2026-03-16 - Research scope convergence for TODO List MVP

### Context
Owner requested entering the research phase to clarify requirements and converge scope for a TODO List MVP.

### Decisions
1. 将项目目标收敛为“可上线的简易 TODO List Web 应用 MVP”。
2. 将 MVP 范围限定为单用户、基础 CRUD、基础持久化、基础部署。
3. 暂不纳入账号体系、协作、提醒、标签、优先级、截止日期、子任务等增强功能。
4. 下一阶段需要 architect 明确技术栈、持久化方式与部署方案。

### Rationale
- 当前目标是尽快交付可用版本并上线。
- 先压缩需求边界，可以降低实现与 QA 风险。
- 将架构决策后移到 architect 阶段，可以避免 research 阶段过早锁死实现。

### Outstanding items
- 持久化方式最终选型。
- 部署平台最终选型。
- 是否保留 description 与筛选等轻量增强项。

## 2026-03-16 - Architect baseline for TODO List MVP

### Context
Architect phase started based on the latest requirements and research decisions.

### Decisions
1. MVP 采用纯前端单页应用架构，不引入后端服务与数据库。
2. 技术栈建议为 React + TypeScript + Vite。
3. 持久化方案选用浏览器 localStorage。
4. 部署方案优先 Vercel，备选 Netlify。
5. 前端代码按 `features/todos` 模块化组织，并通过 service/storage 抽象为未来升级预留接口。

### Rationale
- 与“单用户、无登录、尽快上线”的目标最匹配。
- 降低实现复杂度、部署复杂度与 QA 成本。
- 保留后续平滑迁移到 API + DB 架构的空间。

### Outstanding items
- builder 阶段需最终确定样式方案（Tailwind 或轻量 CSS 方案）。
- owner 后续若要求跨设备同步，需要重新进入架构评审。

## 2026-03-16 - Builder phase implementation plan and phase 1 delivery

### Context
Builder phase started after architect completion. Owner explicitly selected lightweight CSS Modules instead of Tailwind.

### Decisions
1. 样式方案确定为轻量 CSS Modules，不使用 Tailwind。
2. 第一阶段先交付可运行的 MVP 主路径：脚手架、数据层、基础 CRUD UI、筛选与 localStorage 持久化。
3. 当前保留纯前端单页架构，不引入额外状态管理库与后端依赖。
4. 通过 `useTodos` + `storage` 分层，保持未来迁移空间。

### Rationale
- 尊重 owner 的样式方案选择。
- 先完成可运行主路径，可以尽快进入 QA，减少后期集成风险。
- 继续保持实现最小化，符合 MVP 目标。

### Outstanding items
- 是否在 builder 第二阶段补充 README 与部署细节。
- 是否在 QA 前先做一轮交互细节优化。
- 依赖审计中存在 moderate vulnerability，后续上线前需复核。

## 2026-03-16 - QA round 1 failed

### Context
QA validated the phase-1 builder delivery against the latest requirements, architecture, and builder handoff.

### Decisions
1. QA round 1 判定为 fail。
2. 缺陷归类为 builder 修复范围，不需要回退到 architect。
3. builder 必须优先修复三个核心缺陷：
   - 空标题提交后表单被错误清空
   - localStorage 写入失败缺少保护
   - 编辑取消后未保存草稿残留

### Rationale
- 三个问题都直接影响核心交互的一致性与可靠性。
- 缺陷发生在 UI 状态管理与持久化错误处理层，不属于架构方向错误。

### Outstanding items
- builder 修复 defect list 并重新提交 QA。
- QA 回归 CRUD、筛选、持久化、空状态主路径。

## 2026-03-16 - Builder fixes for QA round 1 defects

### Context
Builder resumed after QA round 1 fail and implemented fixes for the reported defect list.

### Decisions
1. 创建表单提交接口改为返回成功/失败布尔值，仅在成功创建后清空输入。
2. localStorage 写入增加异常捕获与结果返回，由 `useTodos` 将失败转换为可展示错误提示。
3. 编辑取消时显式恢复最近已保存值，避免未保存草稿残留。
4. 编辑保存流程改为依赖 `onUpdate` 返回值，保存失败时保持编辑态。

### Rationale
- 这些修改直接对应 QA 缺陷单，且只影响局部实现，不改变既定架构。
- 用返回值驱动表单/编辑态收口，比隐式假设成功更稳。

### Outstanding items
- 重新提交 QA 做回归验证。
- 若 QA 通过，再决定是否进入 release / operator 准备阶段。

## 2026-03-16 - QA round 2 failed

### Context
QA round 2 performed targeted regression, especially around storage-failure behavior and whether the UI incorrectly treats in-memory state updates as persistence success.

### Decisions
1. QA round 2 判定为 fail。
2. 失败主因明确归类为：**UI 误判持久化成功**。
3. builder 需要修复新增、编辑，以及同类 toggle/delete 流程中的成功判定时序问题。

### Rationale
- 当前实现虽然能捕获 localStorage 写入异常并显示错误，但 UI 收口动作仍发生得过早。
- 这会导致用户看到“像是保存成功”的界面结果，而刷新后数据丢失，属于可靠性缺陷。

### Outstanding items
- builder 修复“内存状态更新 ≠ 持久化成功”的交互判定问题。
- QA 第 3 轮继续验证存储失败场景与主路径回归。

## 2026-03-16 - Builder fixes for QA round 2 defects

### Context
Builder resumed after QA round 2 fail to fix the issue where UI state changes were treated as persistence success too early.

### Decisions
1. `useTodos` 改为统一使用 `commitTodos(nextTodos)` 提交状态。
2. `commitTodos` 先执行 `saveTodos(nextTodos)`，仅在成功后才更新 React state。
3. 创建、编辑、切换完成、删除四类操作都以持久化成功作为 UI 成功前提。
4. 持久化失败时，界面保持原状态，仅展示错误提示，不再给出成功假象。

### Rationale
- localStorage 写入本身是同步操作，适合在更新 UI 前先完成持久化校验。
- 这样可以保证“界面展示状态 = 已持久化状态”，消除 QA round 2 指出的时序缺陷。

### Outstanding items
- 提交 QA 第 3 轮，重点验证存储失败场景与主路径一致性。
- 若 QA 通过，再评估是否进入 release / operator 准备阶段。

## 2026-03-16 - QA round 3 passed

### Context
QA round 3 verified the latest builder fixes against the targeted regression checklist and rebuilt the project successfully.

### Decisions
1. QA round 3 判定为 pass。
2. “空标题清空表单”“编辑取消草稿残留”“UI 误判持久化成功”三类问题均已关闭。
3. 项目可以进入 owner review；owner 批准后可进入 release / operator 阶段。

### Rationale
- 当前实现已满足 MVP 范围内的关键交互一致性要求。
- 存储失败场景与正常主路径场景均具备可接受表现。

### Outstanding items
- owner 决定是否直接进入上线准备。
- 上线前可选择性补 README / 部署说明 / 依赖复核。

## 2026-03-16 - Owner review summary prepared

### Context
Owner requested a release-facing summary based on requirements, architecture, builder handoff, and QA output to decide whether to approve operator / release.

### Decisions
1. 当前交付被归纳为可上线的单用户 TODO List MVP。
2. 当前没有功能阻塞项，建议 owner 批准进入 operator / release。
3. 上线范围维持 MVP，不额外扩展功能边界。

### Rationale
- requirements、builder 和 QA 结果已对齐。
- QA 第 3 轮已通过，关键缺陷已关闭。

### Outstanding items
- owner 最终批准是否进入 operator / release。
- 上线前可选择补 README / 部署说明，并复核依赖告警。

## 2026-03-16 - Operator phase started

### Context
Owner approved entering operator / release phase and requested a concrete deployment plan.

### Decisions
1. 输出以 Vercel 为首选、Netlify 为备选的静态站点上线执行方案。
2. 当前先进入 operator 计划与准备阶段，不直接假定已有仓库或部署平台访问权限。
3. 在获得部署平台、代码仓库、域名策略等信息后，再执行真实发布。

### Rationale
- 当前项目适合静态托管，部署路径清晰。
- 缺少平台与仓库信息时，先给出可执行方案比盲目操作更稳。

### Outstanding items
- owner 确认部署平台。
- owner 提供或确认代码仓库位置。
- owner 确认是否使用平台默认域名或绑定正式域名。

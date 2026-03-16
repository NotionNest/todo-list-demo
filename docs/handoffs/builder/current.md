# Builder Handoff

## What changed
### 本次修复目标
修复 QA 第 2 轮指出的“**UI 误判持久化成功**”问题，重点覆盖：
1. 新增 todo 时，只有在持久化成功后才清空表单
2. 编辑 todo 时，只有在持久化成功后才退出编辑态
3. toggle / delete 在持久化失败场景下，不再给出错误的成功假象

### 本次已完成修复
- 重构 `useTodos` 的状态提交流程，引入统一的 `commitTodos(nextTodos)`：
  - 先调用 `saveTodos(nextTodos)`
  - 只有写入成功后才 `setTodos(...)`
  - 写入失败时只设置错误提示，不更新 UI 状态
- 这意味着：
  - **新增 todo**：仅在 localStorage 写入成功后，`createTodo()` 才返回 `true`，表单才会清空
  - **编辑 todo**：仅在 localStorage 写入成功后，`updateTodo()` 才返回 `true`，编辑态才会关闭
  - **toggle / delete**：若持久化失败，列表不会切换完成状态，也不会删除项，避免“界面成功、刷新后丢失”的假象
- 保留了前一轮已修复的交互：
  - 空标题提交不清空表单
  - 编辑取消恢复最近一次已保存值
  - 编辑非法标题保存时保持编辑态
- 已完成生产构建验证：`npm run build` 通过。

## Files or modules touched
- `projects/todo-list/src/features/todos/useTodos.ts`

## Known risks
- 当前仍为单浏览器 localStorage 持久化，不支持跨设备同步，这是 MVP 既定限制。
- 当前关键操作在持久化失败时会选择“不更新 UI”，这是有意为之，用于保证“界面状态 = 已持久化状态”的一致性。
- 仍未补自动化测试，当前主要依赖构建验证与 QA 回归。
- 依赖审计中的 moderate vulnerability 仍待后续处理。

## How QA should verify
1. 空标题提交：
   - 输入空标题或全空格标题提交
   - 应显示错误
   - 表单输入不应被清空
2. 编辑取消：
   - 编辑 todo，修改标题或描述但不保存
   - 点击“取消”
   - 再次进入编辑时，应恢复为最近一次已保存值
3. localStorage 写入失败 - 新增：
   - 模拟 `localStorage.setItem` 抛错
   - 新增 todo 后，应用不应崩溃
   - 页面应显示保存失败类错误
   - 表单不应被清空
   - 列表不应新增该项
4. localStorage 写入失败 - 编辑：
   - 模拟 `localStorage.setItem` 抛错
   - 编辑 todo 并点击保存
   - 应用不应崩溃
   - 页面应显示保存失败类错误
   - 编辑态不应关闭
   - 列表展示不应提前变成新值
5. localStorage 写入失败 - toggle / delete：
   - 模拟 `localStorage.setItem` 抛错
   - 切换完成状态或删除时，UI 不应先表现为成功
   - 页面应显示保存失败类错误
6. 主路径回归：
   - CRUD 正常
   - all / active / completed 筛选正常
   - 刷新后持久化正常
   - 空状态正常
7. 构建验证：
   - `npm run build` 成功

## Whether this is ready for QA
ready for QA。

说明：
- QA 第 2 轮指出的核心问题已按“持久化成功后再提交 UI 状态”的原则修复。
- 当前版本适合进入 QA 第 3 轮定向回归。

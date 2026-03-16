# Release Plan

## Target environment
- 首选部署环境：Vercel
- 备选部署环境：Netlify
- 发布物类型：静态前端站点
- 构建输出目录：`dist/`

## Deployment scope
本次上线范围仅包含当前 TODO List MVP：
- 单用户 Web 应用
- 新增待办
- 编辑待办
- 删除待办
- 标记完成 / 取消完成
- `all / active / completed` 筛选
- localStorage 持久化
- 基础空状态、错误提示、表单校验

明确不在本次上线范围内：
- 登录 / 注册 / 多用户
- 后端 API / 数据库
- 跨设备同步
- 协作能力
- 标签、优先级、截止日期、提醒等增强功能

## Deployment steps

### Option A - Vercel（推荐）
1. 将 `projects/todo-list` 代码推送到 Git 仓库。
2. 在 Vercel 创建新项目并连接该仓库。
3. 设置项目根目录为：
   - `projects/todo-list`
4. 设置构建命令：
   - `npm install --include=dev && npm run build`
5. 设置输出目录：
   - `dist`
6. 触发首次部署。
7. 获得预览 / 生产访问地址。
8. 完成上线后验证。

### Option B - Netlify（备选）
1. 将 `projects/todo-list` 代码推送到 Git 仓库。
2. 在 Netlify 导入项目。
3. 设置基础参数：
   - Base directory: `projects/todo-list`
   - Build command: `npm install --include=dev && npm run build`
   - Publish directory: `projects/todo-list/dist`
4. 触发部署。
5. 完成上线后验证。

## Verification checks
上线后至少检查以下内容：
1. 页面可正常打开，无白屏、无构建资源 404。
2. 新增待办正常。
3. 编辑待办正常。
4. 删除待办正常。
5. 标记完成 / 取消完成正常。
6. `all / active / completed` 筛选正常。
7. 刷新页面后，数据仍然保留。
8. 空状态提示正常。
9. 空标题提交时：
   - 页面显示错误
   - 表单不被清空。
10. 编辑取消后：
   - 草稿恢复到最近一次已保存值。
11. 浏览器控制台无明显阻塞性错误。

## Rollback plan
由于本项目为静态前端站点，回滚策略如下：

### Vercel 回滚
- 使用 Vercel 控制台回滚到上一条稳定部署。
- 若已绑定生产域名，确认域名仍指向上一稳定版本。

### Netlify 回滚
- 使用 Netlify Deploys 页面恢复到上一条稳定 deploy。

### 通用回滚原则
- 若上线后出现阻塞性功能问题：
  - 立即回滚到 QA 已验证通过的上一个稳定版本
  - 暂停继续变更
  - 将问题记录回 decision-log / post-release issue list

## Outcome
当前处于 operator 计划阶段。

状态判断：
- 功能阻塞项：无
- QA 状态：已通过第 3 轮
- 可进入实际部署：是

## Required additional information
在执行真实部署前，还需要 owner 提供或确认以下信息：
1. 选择部署平台：Vercel 还是 Netlify
2. 代码仓库位置（若尚未推送，需要先有 Git 仓库）
3. 是否需要绑定正式域名，还是先用平台默认域名
4. 谁来执行平台侧授权（如果需要登录 Vercel / Netlify）

在这些信息明确前，我可以先把上线方案准备好，但还不能替你完成真实发布。

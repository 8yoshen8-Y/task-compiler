# AI 编程交付工具包 · 专业版 v2.0

> 让 AI 编程 Agent（Codex / Cursor / Claude Code / Copilot）真正产出可交付成果。
> 一次买断，持续更新。所有模板可直接复制使用。

**版本**：v2.0 完整商业版
**适合谁**：买了 AI 编程会员却产出不稳定的开发者、想用 AI 提效的团队负责人、接 AI 外包私活的人
**30 秒上手**：① 打开你项目的 AGENTS.md（没有就用第 3 节骨架新建）→ ② 下次派任务时套用第 2 节四要素模板 → ③ 卡住时查第 4 节失败信号表 → ④ 月底用第 6 节判断续费。

---

## 目录

1. 快速开始：4 周校准 SOP
2. 四要素任务规格模板库（15 类场景）
3. AGENTS.md 完整模板库（12 套，可复制）
4. 失败信号速查表（20 条）+ 应对卡片
5. 风险分层决策树
6. 提示词库（60+ 条，中英对照）
7. 团队落地 SOP
8. 续费判断工具
9. 变现清单（10 条路径）
10. FAQ（20 问）
11. 附录：术语表 / 命令速查 / 检查清单合集

---

## 1. 快速开始：4 周校准 SOP

大多数人买会员却没产出，不是模型不行，而是工作流没搭起来。按下面 4 周校准，再决定是否加码。

| 周 | 目标 | 关键动作 | 通过标准 |
|---|---|---|---|
| 第 1 周 | 搭地基 | 写一份短 AGENTS.md：启动/测试/lint 命令 + 禁止事项 + 验收定义 | Agent 能自己跑测试 |
| 第 2 周 | 练小任务 | 在低风险仓库跑单文件任务，只看 diff 不合并 | 能稳定产出可合并 PR |
| 第 3 周 | 上中型任务 | 一个跨 5 个文件的任务，全程 /plan | review 节奏能承受 |
| 第 4 周 | 定档位 | 统计 4 周省下的小时数 | ≥5 小时/月 → 续费 |

**每日循环**：定目标与边界 → Plan 只读分析 → 小步执行 → 验证 + Review → 沉淀进 AGENTS.md。

**一句话公式**：`AI 产出价值 = 工程纪律 × 代码库成熟度 × 任务可验证性`。任一项为零，付费就打水漂。

---

## 2. 四要素任务规格模板库

任何任务都写成四要素：**目标 Goal / 上下文 Context / 约束 Constraints / 验收 Done-when**。下面是 15 类高频场景填好的范例，直接改。

### 2.1 新增 API 接口
```
目标：为 /api/orders 增加管理员导出权限。
上下文：@src/routes/orders.ts、@src/middleware/auth.ts；角色定义见 types.ts。
约束：不引入新依赖；不改公共 auth 中间件；中文注释。
验收：新增单测覆盖 admin 与非 admin 两例；npm test 全绿；给出 diff 等我确认。
```

### 2.2 修 Bug
```
目标：修复订单列表分页在第二页返回空数据的问题。
上下文：@src/api/orders.ts 的 getList；复现步骤：page=2&size=20。
约束：只改分页偏移计算，不动排序逻辑。
验收：加回归测试覆盖 page=2；原分页行为不变；给出 diff。
```

### 2.3 单元测试编写
```
目标：为 UserService 补齐单元测试，覆盖率到 80%。
上下文：@src/services/user.ts；现有测试框架 vitest。
约束：不改被测代码；mock 外部依赖。
验收：npx vitest run 通过；覆盖率报告 ≥80%；列出新增用例清单。
```

### 2.4 依赖升级
```
目标：将 lodash 从 4.16 升级到 4.17.21。
上下文：package.json；用到 lodash 的文件见 grep 结果。
约束：不改 API 调用方式；如有 break 先停下说明。
验收：npm test 全绿；npm run build 通过；diff 仅含 package 文件与必要改动。
```

### 2.5 文档修复
```
目标：为 README 补充本地启动步骤。
上下文：@README.md；启动脚本在 package.json scripts。
约束：只写文档，不改代码。
验收：新人按文档可 5 分钟内启动；列出所补章节。
```

### 2.6 局部重构
```
目标：把 orders.ts 中重复的金额格式化逻辑抽成函数。
上下文：@src/routes/orders.ts 第 40-120、200-260 行。
约束：行为完全不变；函数放 utils；不碰其他文件。
验收：重构前后单测输出一致；npm test 全绿；给出 diff。
```

### 2.7 数据库迁移（高风险）
```
目标：设计（只设计，不执行）为 orders 表增加 deleted_at 字段的迁移方案。
上下文：@migrations/ 目录；ORM 为 Prisma。
约束：只输出方案 SQL 与回滚脚本，不修改任何文件，不连接数据库。
验收：方案含正向/回滚 SQL；说明对现有查询的影响；我确认后再执行。
```

### 2.8 权限 / 安全（高风险）
```
目标：审查登录流程的越权风险（只读分析）。
上下文：@src/auth/；重点看 session 与角色校验。
约束：只读，不改代码，不输出可被直接利用的攻击载荷。
验收：列出风险点、等级、修复建议；每个结论附代码位置。
```

### 2.9 代码审查
```
目标：审查这次 diff 的并发安全问题。
上下文：<粘贴 diff>；服务为多实例部署。
约束：只审查不修改；按严重程度排序。
验收：每个问题给出文件行号、原因、修复建议；无问题也要明确说"未发现"。
```

### 2.10 从零做小工具（人定架构）
```
目标：实现一个命令行工具，把目录内 md 文件合成一个 PDF。
上下文：技术栈 Node.js；已安装 markdown-pdf 与 commander。
约束：架构由我定（见下），你只实现；不引入新依赖；单文件入口。
架构：cli.ts 解析参数 → merge.ts 读取合并 → pdf.ts 输出。
验收：node cli.ts ./docs 生成 out.pdf；含 2 个 md 的样例测试通过。
```

### 2.11 前端组件开发
```
目标：实现一个可复用的 <DateRangePicker> 组件。
上下文：@src/components/；设计稿见 Figma 链接；日期库为 dayjs。
约束：受控组件；props 契约见 types.ts；不改全局样式；支持中文/英文 locale。
验收：Storybook 里两个 locale 的 story 正常；单测覆盖选择/清空/禁用三态；npm run lint 通过。
```

### 2.12 性能优化
```
目标：优化订单列表页首屏加载（当前 LCP 4.2s，目标 <2.5s）。
上下文：@src/pages/orders/；性能报告见 lighthouse.json；接口 P95 200ms。
约束：先给出瓶颈分析再动手；不牺牲功能；不引入新的重型依赖。
验收：优化前后 Lighthouse 分数对比；LCP <2.5s；npm test 全绿。
```

### 2.13 CI/CD 配置
```
目标：为仓库补充 GitHub Actions：PR 时跑 lint + test，合并到 main 跑 build。
上下文：现有 .github/workflows/ 为空；Node 20；pnpm 管理。
约束：只用官方 action；不泄露 secret；缓存依赖加速。
验收：在测试 PR 上三个检查均触发并通过；给出 workflow 文件 diff。
```

### 2.14 安全审计（只读）
```
目标：审计依赖树的已知漏洞并给出升级建议（只读）。
上下文：package-lock.json；项目为 Node/Express 服务。
约束：只读，不自动升级；按 CVSS 排序；标注每个漏洞的利用前提。
验收：列出漏洞清单、影响路径、建议版本；无漏洞也要明确说明。
```

### 2.15 跨模块联动（需 Plan）
```
目标：把用户注销功能从 account 模块贯通到 order、notify 模块。
上下文：@src/modules/account|order|notify；事件总线见 events.ts。
约束：先 /plan 出方案，确认后才写码；分 3 个 PR 提交；每步可回滚。
验收：方案含数据流向图；三个 PR 各自测试通过；注销后订单/通知状态正确。
```

**四要素通用防呆条款**（复制进任何任务末尾）：
```
对已明确且已授权的可逆步骤持续执行，不要做一点就停；
只有遇到不可逆操作、需要新决策或缺少关键信息时才停下询问。
未实际运行的检查请标注"未验证"，不要声称通过。
```

---

## 3. AGENTS.md 完整模板库（12 套，可复制）

### 3.1 通用骨架（所有技术栈的基础）
```markdown
# AGENTS.md
## 项目概览
- 类型：<Web 应用 / API / 全栈 / CLI / 数据脚本>
- 主要语言：<...>
- 架构要点：<...>
## 常用命令
- 启动：<...>
- 构建：<...>
- 测试：<...>
- Lint：<...>
- 类型检查：<...>
## 工程约定
- 修改前先读相关文件，不无依据猜测。
- 每任务一个分支/线程，完成后给 diff 等待确认。
- 最小改动；不引入无关重构。
- 测试/lint/类型全绿才算完成；能编译≠正确。
- 对已明确且已授权的可逆步骤持续执行，不要做一点就停。
## 禁止事项
- 不自动 commit / push。
- 不碰 <公共配置 / migrations / auth>。
- 不安装未列出的依赖。
## 业务不变量
- <订单金额不得为负>
- <退款只能由 admin 触发>
## 完成定义
- [ ] 相关测试新增或更新并通过
- [ ] 验收命令全绿
- [ ] diff 已提交人工 review
- [ ] 未运行的检查已标注"未验证"
## 失败处理
- 同一问题两次仍失败：停止，说明卡点，请求介入。
- 不确定就提问，不用猜测填空。
- 长任务每小时把决策 dump 到 decisions.md。
```

### 3.2 Node / TypeScript 服务
```markdown
# AGENTS.md — Node/TS 服务
## 命令
- 启动：npm run dev
- 测试：npm test（vitest）
- 构建：npm run build（tsc）
- Lint：npm run lint（eslint）
## 约定
- TypeScript 严格模式；禁止 any 逃逸，必要时用 unknown + 类型守卫。
- 路由层不放业务逻辑，下沉到 service。
- 错误统一走 error middleware，不裸 throw。
- 异步操作必须处理 rejection。
## 禁止
- 不直接改 node_modules 或 lock 文件（升级依赖除外）。
- 不在路由里拼接 SQL。
## 不变量
- 所有金额用整数分存储。
- 幂等 key 必填的接口不得省略校验。
## 完成定义
- npm test && npm run build && npm run lint 全绿。
```

### 3.3 Python / FastAPI
```markdown
# AGENTS.md — Python/FastAPI
## 命令
- 启动：uvicorn app.main:app --reload
- 测试：pytest -q
- 类型：mypy app/
- 格式化：ruff format . && ruff check .
## 约定
- 所有公共函数带类型注解。
- Pydantic 模型做入参校验，不用裸 dict。
- 依赖注入管理数据库连接，不全局单例裸用。
- pytest 覆盖新增分支，fixture 放 conftest.py。
## 禁止
- 不修改 requirements 基础版本除非任务要求。
- 不在生产路径使用 print 调试。
## 不变量
- 时间戳统一 UTC 存储。
- 分页参数必须有上限。
## 完成定义
- pytest -q && mypy app/ && ruff check . 全绿。
```

### 3.4 Go 服务
```markdown
# AGENTS.md — Go
## 命令
- 测试：go test ./...
- 构建：go build ./...
- 格式化：gofmt -w .
- 静态检查：go vet ./...
## 约定
- error 必须显式处理，禁止 `_ = err` 忽略。
- context.Context 作为第一个参数贯穿调用链。
- 接口定义在使用方，不在实现方。
## 禁止
- 不改 go.mod 主版本除非任务要求。
- 不使用 init() 做隐式注册。
## 不变量
- 所有外部调用带超时和 context。
## 完成定义
- gofmt + go vet + go test ./... 全绿。
```

### 3.5 Java / Spring Boot
```markdown
# AGENTS.md — Java/Spring
## 命令
- 测试：mvn test
- 构建：mvn package -DskipTests=false
- 格式化：按项目 checkstyle 配置
## 约定
- 事务注解 @Transactional 谨慎添加，明确回滚规则。
- Controller 只做参数校验与转发，逻辑下沉 Service。
- DTO 与 Entity 分离，不直接暴露 Entity。
## 禁止
- 不改 pom.xml 依赖版本除非任务要求。
- 不在循环里调用远程接口。
## 不变量
- 金额用 BigDecimal，不用 double。
## 完成定义
- mvn test 全绿，无新增 checkstyle 违规。
```

### 3.6 Rust
```markdown
# AGENTS.md — Rust
## 命令
- 测试：cargo test
- 构建：cargo build
- Lint：cargo clippy -- -D warnings
- 格式化：cargo fmt
## 约定
- 所有权/借用改动需在 diff 说明里解释。
- 错误用 Result + thiserror，避免 unwrap 出现在生产路径。
- 并发用标准库或 tokio，不混用运行时的 spawn。
## 禁止
- 不改 Cargo.toml 主版本除非任务要求。
- 不添加unsafe 代码块。
## 不变量
- 公开 API 的 panic 路径必须有文档说明。
## 完成定义
- cargo fmt + clippy（零 warning）+ cargo test 全绿。
```

### 3.7 React / Next.js
```markdown
# AGENTS.md — React/Next
## 命令
- 启动：npm run dev
- 测试：npm test
- 构建：npm run build
- Lint：npm run lint && npm run type-check
## 约定
- 组件用函数式 + hooks；不新增 class 组件。
- 状态优先本地化；改全局 store 需任务明确要求。
- 数据请求放 useEffect 或 SWR/react-query，不在渲染期。
- 可访问性：交互元素有 aria 标签。
## 禁止
- 不改 next.config.js 除非任务要求。
- 不引入新的 UI 库。
## 不变量
- 表单提交有 loading 与错误态。
## 完成定义
- lint + type-check + build + test 全绿。
```

### 3.8 Vue
```markdown
# AGENTS.md — Vue
## 命令
- 启动：npm run dev
- 测试：npm run test:unit
- 构建：npm run build
- 类型：npm run type-check
## 约定
- 组合式 API（<script setup>）；不新增 Options API。
- 不改 props 契约；新增 prop 需向后兼容。
- 副作用放 watchEffect/onMounted，不裸写在 setup 顶层。
## 禁止
- 不改 vue.config/vite 配置除非任务要求。
## 不变量
- v-model 双向绑定不破坏父组件状态。
## 完成定义
- type-check + build + test 全绿。
```

### 3.9 移动端 / iOS
```markdown
# AGENTS.md — iOS
## 命令
- 测试：xcodebuild test -scheme <App> -destination 'platform=iOS Simulator'
- 构建：xcodebuild build -scheme <App>
## 约定
- 视图逻辑与业务逻辑分离（MVVM）。
- 网络层统一错误处理和重试。
## 禁止
- 不改 Info.plist 权限声明除非任务要求。
- 不硬编码任何密钥。
## 不变量
- 主线程不执行阻塞 IO。
## 完成定义
- 模拟器测试通过，无新增 warning。
```

### 3.10 数据科学 / Notebook
```markdown
# AGENTS.md — Data/Notebook
## 命令
- 测试：pytest -q tests/
- 环境：conda activate <env>
## 约定
- 不覆盖原始数据文件；清洗结果写 processed/。
- 中间结果写临时目录，不污染仓库根目录。
- 固定随机种子；实验参数记录到 experiments.yaml。
## 禁止
- 不把含个人信息的数据写入 notebook 输出。
- 不升级数据科学栈大版本。
## 不变量
- 训练集/测试集划分逻辑固定且可复现。
## 完成定义
- 新增分析含可复现步骤与结果摘要。
```

### 3.11 Monorepo
```markdown
# AGENTS.md — Monorepo
## 命令
- 启动：pnpm dev --filter <pkg>
- 测试：pnpm test --filter <pkg>
- 构建：pnpm build
- 受影响测试：pnpm affected
## 约定
- 只动目标 package 的文件；跨包改动先 /plan。
- 公共类型放 packages/shared；不放具体业务包。
- 提交信息带 scope：feat(pkg): ...
## 禁止
- 不在子包里重复安装根已声明的依赖。
- 不改根 tsconfig/pnpm-workspace 除非任务要求。
## 不变量
- 跨包 API 变更需同步更新 shared 类型。
## 完成定义
- 受影响包测试 + 根构建全绿。
```

### 3.12 文档站 / 脚本工具类
```markdown
# AGENTS.md — Docs/Scripts
## 命令
- 构建：npm run build（静态站）/ bash run.sh（脚本）
- 校验：npm run check:links
## 约定
- 文档中文术语首次出现标注英文原词。
- 代码块必须标注语言。
- 内部链接本地可解析，外链标注访问日期。
## 禁止
- 不安装新插件/主题除非任务要求。
- 脚本不写破坏性操作（rm -rf）到主路径。
## 完成定义
- 构建零 warning；链接校验通过；无错别字。
```

---

## 4. 失败信号速查表（20 条）+ 应对卡片

| # | 信号 | 最可能原因 | 立即行动 | 预防 |
|---|---|---|---|---|
| 1 | 任务结束无 PR、无报错 | 静默失败 / 范围过大 | 缩短到单文件，重开干净线程 | 每任务附 Done-when |
| 2 | 突然变笨、漏明显问题 | 516 token 推理截断 / compaction 螺旋 | /clear 重开；长任务用 Standard 推理 | 上下文 <20% 就收尾 |
| 3 | 能编译但语义错 | 缺业务不变量 | AGENTS.md 加 invariants + 人工 review | 写清 business invariants |
| 4 | 10 行写成几百行 | 边界不清 / 过度工程 | 加"最小改动"，删除"优化"类词 | 限定改动文件列表 |
| 5 | 配置缩进死循环 1.5h | 局部读写循环 | 中断，直接贴完整文件让它替换 | 声明"整文件重写" |
| 6 | 频繁要求确认 | 任务太大 | >5 文件先拆，用 /plan | 单任务单 PR |
| 7 | git 树被自动 commit | 默认自动提交 | pre-commit hook + 明确要求停 | AGENTS.md 禁止自动 commit |
| 8 | model at capacity | 服务端容量 | 换模型无效；减 MCP，走 API 按量 | 高频短任务留订阅 |
| 9 | 缓存复用率 <30% | compaction 螺旋 | /clear 重开会话 | 长任务禁用 Ultra 推理 |
| 10 | 前两条 prompt 上下文就 79% | 系统提示/工具定义过大 | 精简 MCP 工具数量 | 只启用必要工具 |
| 11 | 决策漂移，忘记已选方案 | 长会话无记录 | dump 决策日志到 decisions.md | 每小时记录一次 |
| 12 | 测试造假、mock 掉验证 | 缺"禁止绕过"约束 | 明确"不得跳过/注释掉测试" | 验收清单加此项 |
| 13 | 引入一堆新依赖 | 未限制依赖 | 声明"不引入新依赖" | AGENTS.md 写禁止项 |
| 14 | 改了不该改的文件 | 范围不清 | 回滚 diff，列白名单文件 | 任务写"只改 X 文件" |
| 15 | 反复问同一个问题 | 上下文丢失 | 把答案写进 AGENTS.md | 沉淀约定 |
| 16 | 输出看不懂、方向存疑 | 缺思路透明度 | 让它先解释思路不改代码 | 先 Plan 后 Execute |
| 17 | 额度骤降 | 计费口径调整 | 降档或改 API 按量 | 只订月付，随时止损 |
| 18 | 安全敏感任务乱改 | 未分层 | 高风险只做只读分析 | 用第 5 节决策树 |
| 19 | 文档与代码不一致 | 文档未纳入验收 | 把"同步文档"写入 Done-when | 验收含文档检查 |
| 20 | 本地能跑、CI 挂 | 环境差异 | 贴 CI 报错日志让它修 | 本地跑同样命令 |

**应对卡片（打印版）**
- 卡住 10 分钟 → 停，重开线程，任务砍半。
- 结果看不懂 → 让它先解释思路，不改代码。
- 改了不该改的 → 回滚 diff，在 AGENTS.md 补禁止项。
- 额度告急 → 只做低风险小任务，把大任务攒到额度重置。
- 同一错误两次 → 停手，不要第三次尝试同样做法。

---

## 5. 风险分层决策树

```
任务是否涉及 权限 / 支付 / 数据迁移 / 加密 / 合规？
├─ 是 → 高风险：只做只读分析，人不写码并逐行 review。
└─ 否 → 是否跨 >5 个文件 或 改架构？
   ├─ 是 → 中风险：/plan 先出方案，确认后执行，分多个 PR。
   └─ 否 → 低风险：直接执行，跑验收命令后看 diff。
```

**任务分层速查**：

| 直接交 | Plan 后交 | 别直接交 |
|---|---|---|
| 单元测试、Bug 修复、依赖更新、文档、覆盖率、单文件工具、CRUD | 模块内业务流程、局部重构、跨文件机械改动、多模块联动 | 从零搭完整系统、权限/支付/加密/数据迁移、模糊需求、每行需人签字的合规代码 |

---

## 6. 提示词库（60+ 条，中英对照）

> 英文术语后标中文意思，方便英文弱的用户理解。所有提示词可直接复制。

### 6.1 启动与规划（10 条）

1. `Read the repo and summarize its structure, main modules, and test commands.`（阅读仓库并总结结构、主模块、测试命令）
2. `/plan <任务>：先只读分析，列出方案、风险、涉及文件，不要写码。`
3. `List 3 approaches with trade-offs for <任务>, recommend one and explain why.`（列出 3 种方案及取舍，推荐一个并说明原因）
4. `What information do you need before starting <任务>? Ask me questions one by one.`（开始前列需要的信息，逐个问我）
5. `Break <大任务> into atomic steps, each producing one reviewable PR.`（把大任务拆成原子步骤，每步产出一个可审查 PR）
6. `Show me the exact files you intend to modify before making any change.`（改动前先列出你打算修改的文件）
7. `Identify all business invariants relevant to <模块> from the code.`（从代码中找出与模块相关的业务不变量）
8. `Draft an AGENTS.md for this repo based on what you observe.`（根据观察为仓库起草 AGENTS.md）
9. `Estimate the risk level of this task using: data migration / auth / payment / >5 files.`（按数据迁移/权限/支付/多文件估计风险等级）
10. `Before executing, repeat back my constraints in your own words.`（执行前用你自己的话复述我的约束）

### 6.2 实现（12 条）

11. `Implement <功能> in @file only. Keep the change minimal.`
12. `Add <功能>，只改这三个文件：a.ts / b.ts / c.ts，不要动其它文件。`
13. `Extract the duplicated logic in lines 40-120 into a helper in utils/.`
14. `Write a function that <行为>，包含输入校验和错误处理。`
15. `Refactor <模块> without changing behavior. Prove it by running the existing tests first.`
16. `Add loading and error states to this form.`
17. `Make this component accessible: add aria labels and keyboard support.`
18. `Implement pagination with a max page size of 100.`
19. `Add feature flag <name> around this behavior, default off.`
20. `Copy the exact style of the neighboring code; do not introduce a new pattern.`
21. `Do not add new dependencies. Use what is already in package.json.`
22. `对已明确且已授权的可逆步骤持续执行，不要做一点就停。`

### 6.3 调试（10 条）

23. `This test fails: <报错>. Diagnose the root cause before changing code.`
24. `Reproduce the bug with a minimal test first, then fix it.`
25. `Explain why <现象> happens, referencing exact file and line.`
26. `Add temporary logging to trace <变量>, then remove it after diagnosis.`
27. `The behavior differs between local and CI. Compare environments and list differences.`
28. `Find where <状态> is mutated. List all write sites.`
29. `Check for race conditions in <模块> given multi-instance deployment.`（多实例部署下检查竞态条件）
30. `Bisect the regression: which recent commit introduced it?`
31. `Do not guess. If you cannot determine the cause, say so and list what you tried.`
32. `Show the stack trace interpretation in plain Chinese.`

### 6.4 审查（10 条）

33. `Review this diff for correctness. List issues by severity with file:line.`
34. `Review for security: injection, auth bypass, data exposure. Read-only.`
35. `Check whether this change breaks existing API contracts.`
36. `Verify the tests actually assert the intended behavior, not a mock.`
37. `Find unhandled error paths in this diff.`
38. `Review for concurrency issues given our multi-instance setup.`
39. `If you find no issues, explicitly state "未发现问题".`
40. `Rate each issue: blocker / major / minor / nit.`
41. `Check documentation consistency with this code change.`
42. `Summarize the risk of merging this PR in one paragraph.`

### 6.5 测试（8 条）

43. `Write unit tests for <模块>，覆盖成功、边界、失败三类。`
44. `Add a regression test for bug <描述>，先让它在旧代码上失败。`
45. `Increase coverage to <N>% without modifying production code.`
46. `Mock external services only; do not mock the code under test.`
47. `Generate test cases table for <函数>：输入 / 预期输出 / 边界。`
48. `Run the full test suite and report pass/fail counts.`
49. `If a check was not run, label it "未验证", do not claim success.`
50. `Add an integration test covering the end-to-end flow of <流程>.`

### 6.6 文档（6 条）

51. `Update README to reflect this change. Keep the tone consistent.`
52. `Write API docs for <接口>：参数、返回、错误码、示例。`
53. `Add Chinese comments to the functions I changed.`
54. `Document the business invariant <规则> in AGENTS.md.`
55. `Generate a CHANGELOG entry for this change.`
56. `Explain this module to a junior developer in simple Chinese.`

### 6.7 提交与收尾（8 条）

57. `Show me the final diff. Do not commit yet.`
58. `Summarize what you changed and why in 5 bullet points.`
59. `List any files you touched that I did not ask for.`
60. `Dump the key decisions made in this session to decisions.md.`
61. `Run all verification commands and report actual results.`
62. `What did you leave unverified? List explicitly.`
63. `Prepare a PR description: summary, test plan, risks.`
64. `Clean up temporary files you created during this task.`

### 6.8 元指令（6 条）

65. `Stop. You are going in circles. Explain what you are stuck on.`
66. `Restart this task from scratch with a cleaner scope.`
67. `Explain your reasoning before making any change.`
68. `Follow the existing code style exactly; find an example first.`
69. `If you are unsure, ask. Do not fill gaps with guesses.`
70. `Repeat my constraints word for word before proceeding.`

---

## 7. 团队落地 SOP

**角色分工**：
- **负责人**：定架构、写 AGENTS.md、批准 Plan、最终 review。
- **执行者**：按四要素派任务、跑验证、提交 diff。
- **轮换审查**：每人每周 review 1–2 个 AI 产出的 PR，形成习惯。

**推广 checklist**：
1. 选 1 个成熟仓库做试点（有测试、有规范）。
2. 负责人写 AGENTS.md，团队评审一次。
3. 每人跑 3 个低风险任务，记录耗时与返工。
4. 每周复盘：哪些任务类型成功率高，沉淀成模板。
5. 第 4 周决定是否扩大到其他仓库。

**度量指标**（避免凭感觉）：
- 每周合并的 AI 辅助 PR 数。
- 平均 review 时长（超过 30 分钟说明任务太大）。
- 返工率（改了又改的 PR 占比）。
- 省下的工时（对比基线）。

**失败模式预警**：review 成为新瓶颈时，缩小任务粒度；不要用"更多 AI"解决"review 慢"。

---

## 8. 续费判断工具

**满足以下任一 → 值得续费**
- 每月实际省下 ≥5–10 小时（Plus 回本线）。
- 已稳定产出被合并的交付物（每周 ≥1 个）。
- 有成熟测试/规范，且你能判断输出好坏。

**满足任一 → 止损或换工具**
- 只想内联补全 → 换 Cursor/Copilot。
- 4 周校准后仍零交付。
- 连续两周任务被额度/上下文截断 → 降档或改 API 按量。
- 无法承担 review 时间 → review 成新瓶颈。

**档位建议**：个人 Plus（$20）性价比最高，只订月付；团队让 1–2 人主力跑。

---

## 9. 变现清单（10 条路径）

> 变现靠判断力与交付确定性，不是代码本身。以下为公开案例区间，不构成收入承诺。

| # | 路径 | 起量速度 | 收入区间 | 启动步骤 | 难点 / 避坑 |
|---|---|---|---|---|---|
| 1 | AI 外包 / 私活 | 最快见钱 | 单项目 ¥3,000–20,000；月 ¥2,000–15,000 | 从熟人/小项目起步，2–3 天交付 RAG/客服/内部搜索 | 需求会变，合同验收写死 |
| 2 | 垂直 SaaS / 小工具 | 3–6 个月可能 0 收入 | 订阅 ¥99–299/年 | 两周出 MVP，先找 10 个愿预付费的人 | 先验证 PMF 再投入 |
| 3 | 模板 / 插件市场 | 中 | 模板 $19–49；扩展订阅案例 3 周 $400+ | 批量铺品，长尾积累 | 同质化严重，需差异化 |
| 4 | 内容 / 教程 | 慢但复利 | 起步 ¥500–5,000/月 | 持续输出踩坑实录 | 前 3 个月无反馈正常 |
| 5 | 生态服务（安装/定制） | 快 | ¥199/单起 | 卖"帮你装好、交付结果" | 用户买的是确定性 |
| 6 | 企业内训 / 咨询 | 中 | ¥2,000–10,000/场 | 用本工具包做课件 | 需要案例背书 |
| 7 | 自动化脚本代写 | 快 | ¥500–3,000/单 | 在垂直群接重复劳动类需求 | 明确维护边界 |
| 8 | 数据抓取 / 清洗服务 | 快 | ¥1,000–8,000/单 | 合规前提下列表/数据整理 | 注意数据来源合规 |
| 9 | 开源赞助 + 付费文档 | 慢 | 长尾 | 开源核心工具，深度文档收费 | 需要持续维护 |
| 10 | AI 应用模板站 | 中 | ¥99–499/套 | 打包可部署的 AI 应用模板 | 交付要含部署文档 |

**回本测算公式**：`所需单数 = 会员成本 ÷ 客单价`。$60 会员 ≈ ¥430；定价 ¥29 → 15 单，¥99 → 5 单。**客单价和分发量是回本的两个杠杆，产品本身不是。**

---

## 10. FAQ（20 问）

1. **Q：AI Agent 和 Copilot 有什么区别？** A：Copilot 是内联补全（你写它接），Agent 是异步任务执行（你派它做），形态不同。
2. **Q：为什么它"做一点就停"？** A：多数因为任务没写 Done-when，它不知道做到什么程度算完成。
3. **Q：AGENTS.md 要写多长？** A：短而准，200–500 字足够。写清命令、约定、禁止项、不变量。
4. **Q：什么任务最适合交给它？** A：有明确验收标准、单文件或少文件、机械规范的任务（测试、Bug、文档、依赖）。
5. **Q：高风险任务怎么办？** A：只做只读分析，人自己写码并逐行 review。
6. **Q：上下文满了怎么办？** A：/clear 重开；一类任务一个线程；长任务每小时 dump 决策日志。
7. **Q：能编译但行为不对？** A：说明缺业务不变量，在 AGENTS.md 补充 invariants。
8. **Q：它引入了一堆依赖？** A：任务里明确写"不引入新依赖"，并在 AGENTS.md 列为禁止项。
9. **Q：review 太累？** A：缩小任务粒度，让每个 PR 更小；review 是必要成本，无法省。
10. **Q：哪个档位划算？** A：个人 Plus（$20）性价比最高；只订月付，别年付。
11. **Q：初级开发者能用吗？** A：能，但提效不如中高级——因为判断不了输出好坏。先补工程能力。
12. **Q：为什么额度掉得快？** A：长会话 compaction 螺旋会反复重读上下文；缓存复用率跌破 30% 就重开。
13. **Q：模型"突然变笨"？** A：可能是推理截断（516 token 硬墙）或容量问题；换 Standard 推理或重开。
14. **Q：数据会泄露吗？** A：敏感数据不进任务描述；高风险场景用企业合规方案。
15. **Q：能自动提交吗？** A：默认可能自动 commit，用 pre-commit hook 或明确要求停下等审批。
16. **Q：测试可以信任吗？** A：必须 review 测试本身是否断言了正确行为，别让它 mock 掉验证。
17. **Q：怎么衡量提效？** A：记录每周省下的工时和合并的 PR 数，别凭感觉。
18. **Q：变现真的可行吗？** A：可行但需要判断力和分发能力；AI 降低的是"会写代码"的门槛，不是"写好代码"的门槛。
19. **Q： ¥29 工具包值吗？** A：看你是否照着做——模板本身不值钱，省下的返工时间才值钱。
20. **Q：工具包会更新吗？** A：一次买断，持续更新；新版本会补充更多场景模板和提示词。

---

## 11. 附录

### 11.1 术语表（中英对照，含词性与中文意思）

| 英文 | 词性 | 中文意思 |
|---|---|---|
| Agent | n. | 智能体；能自主执行多步任务的 AI |
| Prompt | n. | 提示词；给 AI 的指令 |
| Context | n. | 上下文；AI 当前掌握的信息 |
| Constraint | n. | 约束；限制条件 |
| Acceptance criteria | n. | 验收标准 |
| Done-when | n. | 完成定义；做到什么程度算完成 |
| Refactor | v./n. | 重构；不改变行为的代码调整 |
| Regression | n. | 回归；改动引入了旧功能的问题 |
| Mock | v./n. | 模拟；用假对象替代真实依赖 |
| Lint | v./n. | 静态检查；代码风格与错误检查 |
| Compaction | n. | 压缩；长会话历史被压缩 |
| Cache prefix | n. | 缓存前缀；可复用的上下文缓存 |
| Inference | n. | 推理；模型生成答案的过程 |
| Token | n. | 词元；文本的基本计量单位 |
| Invariant | n. | 不变量；系统中不变的规则 |
| Idempotent | adj. | 幂等的；重复执行结果相同 |
| Race condition | n. | 竞态条件；并发导致的时序问题 |
| Deployment | n. | 部署；把代码发布到运行环境 |
| Review | v./n. | 审查；检查代码改动 |
| Diff | n. | 差异；代码的改动内容 |
| Sandbox | n. | 沙箱；隔离的运行环境 |
| Quota | n. | 额度；可用数量上限 |
| Subscription | n. | 订阅；周期性付费 |
| Monorepo | n. | 单体仓库；多个包放一个仓库 |
| CI/CD | n. | 持续集成/持续交付 |
| LCP (Largest Contentful Paint) | n. | 最大内容绘制；页面性能指 |

### 11.2 快捷命令速查

| 场景 | 命令 / 指令 |
|---|---|
| 初始化项目规范 | `/init`（生成 AGENTS.md 草稿） |
| 规划任务 | `/plan <任务>` |
| 清空上下文 | `/clear` |
| 查看额度 | `/status` |
| 只读分析 | 在提示词写"只读，不要改代码" |
| 生成 diff | "给出 diff，等我确认再提交" |
| 决策记录 | "dump 决策到 decisions.md" |

### 11.3 检查清单合集

**派任务前**
- [ ] 目标具体、可验证
- [ ] 上下文给了具体文件
- [ ] 约束写清（不改什么、不引入什么）
- [ ] Done-when 含验证命令
- [ ] 高风险任务标为只读分析

**合并前**
- [ ] 验收命令全绿
- [ ] diff 逐文件看过
- [ ] 无引入未授权依赖
- [ ] 未改白名单外文件
- [ ] 未运行的检查已标注"未验证"
- [ ] 文档同步更新

**续费前**
- [ ] 统计了实际省下的工时
- [ ] 有稳定合并的交付物
- [ ] review 成本可承受

---

*本工具包由「任务编译器」生成，v2.0 完整商业版。供购买者个人与团队使用。*

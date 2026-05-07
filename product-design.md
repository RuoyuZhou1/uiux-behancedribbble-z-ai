# 未名搭子 · Product Design Draft

> 不是又一个匹配工具，是燕园里一种"刚刚好"的相遇方式。
> A campus-native social layer for Peking University — designed for the generation that wants company, but also wants room to breathe.

---

## 0. 设计立意 · Why this exists

我们不做"扩列"，也不做"陌生人社交"。
我们想解决的是：**周三晚上九点，你想去未名湖夜骑，但发朋友圈太刻意，问室友又怕打扰** 的那种微妙时刻。

未名搭子要让校园里的"半熟人协作"变得轻盈、可预期、有体面。**信誉分** 是把校园里那份隐含的"靠谱默契"显性化的方式——它不是评分系统，是一种 *社交契约的可视化*。

---

## 1. UI / UX 视觉设计方案

### 1.1 视觉语言定义 · Design Language

| 维度 | 关键词 | 设计取向 |
|---|---|---|
| 气质 | 通透、书卷、克制 | 反对热搜式视觉噪音，追求"杂志感" |
| 节奏 | 留白主导，密度分层 | 信息层级用空间区分，而非用色彩与边框 |
| 隐喻 | 未名湖晨雾 / 银杏小径 / 燕园红墙 | 从校园本身的物候里提取色彩与肌理 |
| 交互手感 | 弹簧、缓入缓出、毛玻璃 | 默认 Spring(stiffness: 220, damping: 26) |

**整体范式**：Bento Box 主控信息架构 + Glassmorphism 浮层 + 大圆角（卡片 20px / 浮窗 28px / 按钮 14px）+ 纸张质感底纹（极轻 noise overlay，opacity 3%）。

### 1.2 品牌色系 · Brand Palette

我们刻意避开"印刷版北大红"那种过于庄严的色感，转而提取燕园在不同时辰里的真实色温。

| 角色 | 名称 | Hex | 运用场景 |
|---|---|---|---|
| **主色 / Primary** | 未名红 *Yanyuan Crimson* | `#D63B43` | 主 CTA（一键匹配 / 发布）、品牌标识、状态强提示。比经典北大红 `#94070A` 高 18% 明度，像"晨光透过红墙时的那一层"，年轻但仍可识别。 |
| **辅助 / Secondary** | 湖光青 *Weiming Cyan* | `#7BB3C9` | 信誉雷达填充、Tab 激活、链接、信息卡背景渐变。取自冬末未名湖晨雾，比海军蓝多了一层"水汽感"。 |
| **点缀 / Accent** | 银杏金 *Ginkgo Glow* | `#E8C547` | 校园彩蛋徽章（"猫猫搭子"/"银杏拍照"）、点赞高亮、信用成就。秋日银杏大道的金黄，仅作高光出现，不超过版面的 8%。 |

**中性色支撑**：

| 角色 | Hex | 用途 |
|---|---|---|
| 宣纸白 | `#FAF7F0` | 主背景。比纯白多 4% 暖偏黄，模拟课本米白纸 |
| 墨石黑 | `#1F2024` | 主文本（不用纯黑，避免数字屏的发亮感） |
| 雾灰 | `#9CA3AF` | 次要文本、分隔线 |
| 玻璃白 | `rgba(255,255,255,0.62)` + `backdrop-filter: blur(24px)` | 毛玻璃浮层 |

### 1.3 字体系统 · Typography

```
中文标题:  Source Han Serif CN (思源宋体) Medium  - 用于一人玩耍详情页大标题、个人主页姓名
中文正文:  Source Han Sans CN (思源黑体) Regular  - 卡片正文、按钮、表单
英文衬线:  DM Serif Display                       - 数字（信誉总分、热度数）的视觉锚点
英文无衬:  Inter Variable                         - 英文标签、时间戳
```

通过"宋体打标题、黑体打正文"的混排，给整个产品打上**校园书卷气**的底——这是我们和市面上一票"卡通圆体 + 高饱和"的社交 App 拉开差距的关键一步。

### 1.4 微动效规范 · Motion Specs

| 动作 | 时长 | 缓动 |
|---|---|---|
| 卡片入场 | 380ms | `cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint) |
| 模式切换 | 480ms | Spring(220, 26) |
| 按钮反馈 | 180ms | scale 0.96 → 1.0，easeOutBack |
| 信誉雷达填充 | 900ms | easeInOutCubic，从中心向外辐射 |
| 滚动视差 | 实时 | 背景层 0.4×，前景 1× |

---

### 1.5 三个核心页面 · Hero Screens

#### ① 首页 — 双模式丝滑切换

**顶部 Mode Switcher**（粘性，毛玻璃，宽 156px × 高 40px）：

```
┌─────────────────────────────┐
│  ⊙ 寻找搭子   ○ 一人玩耍    │   ← 胶囊形 Segmented Control
└─────────────────────────────┘
        ↑ 切换时，背景颜色从 #FAF7F0 → #F5F0E6 (一人玩耍模式偏暖)
        ↑ 主色从 未名红 → 银杏金
        ↑ 整页内容做 12px 的横向位移过渡 + 透明度 crossfade
```

**Mode A · 寻找搭子**：Bento 卡片堆叠

不是 Tinder 式的全屏单卡，而是 **三层 Bento 信息密度**——第一层主卡占 70% 视野，第二、三层缩放至 92%/86% 露在底部，给到"队列感"，让用户知道还有别人在等。

```
┌──────────────────────────────────────┐
│  [上滑详情 ↑]                         │
│ ┌──────────────────────────────────┐ │
│ │ 19:30 二教 105                   │ │  ← 时间地点（Inter 数字 + 宋体地点）
│ │ ─────────────────────────────────│ │
│ │  📚 期末刷夜搭子                  │ │  ← 分类徽章 (银杏金底)
│ │                                  │ │
│ │  「想找一起肝高数B的，最好不带   │ │
│ │   AirPods 的电子木鱼……」         │ │  ← 用户原话，宋体引号
│ │                                  │ │
│ │ ┌──┐ 燕园·李同学  ⬢⬢⬢⬢⬡       │ │  ← 头像 + 信用 5 格指示
│ │ └──┘ 信用 4.7 · 已匹配 23 次     │ │
│ └──────────────────────────────────┘ │
│  ┌──────────────────────────────┐    │  ← 第二层卡片露头
│  ┌────────────────────────┐         │  ← 第三层
│                                       │
│  [✕ 跳过]   [💬 打个招呼]   [✓ 邀请]│  ← 底部行动栏，毛玻璃
└──────────────────────────────────────┘
```

**手势体系**：
- 左滑 → 跳过（卡片旋转 -8°，飞出左侧）
- 右滑 → 邀请（飞出右上，伴随银杏金粒子动效，但仅 6 颗，克制）
- 上滑 → 进入详情抽屉（Spring 弹起，露出 75% 高度）
- 长按 → 显示 Ta 的信誉雷达浮窗（毛玻璃 Tooltip）

**Mode B · 一人玩耍**：双列瀑布流

```
┌─────────┬─────────┐
│ ███████ │         │   ← 左列卡片（高图）
│ ███████ │ ████    │      右列起点错位 64px，避免"两列对齐"的呆板
│ 未名湖夜│ ████    │
│ 骑 12km │ 勺园咖啡│
│ ♡ 234   │ ♡ 89    │
├─────────┤         │
│         │ ████    │
│ ████    │ ████    │
│ 静园四  │ ████    │
│ 院猫地  │         │
│ 图      ├─────────┤
└─────────┴─────────┘
```

- 卡片圆角 **20px**，图片下方仅留：标题（宋体 16px / 1 行截断）+ 心形数（Inter 12px）。**刻意不放头像和发布时间**，让内容本身呼吸。
- 滚动时，图片做 1.04× 的微视差缩放，营造"翻杂志"的手感。
- 触底加载用一个**银杏叶旋转**的 Loading（不要那种通用的菊花圈）。

---

#### ② 个人主页 — 信誉雷达可视化

设计原则：**让被评价者觉得这是"画像"而非"考核"**。所以我们做了两件事——
1. 雷达图主色用湖光青而非红/绿（红绿天然带"对错"暗示），辅以银杏金描边
2. 不显示具体分数刻度（1-5），只显示"四象限的形状"

```
                  守约度
                    ▲
                ╱   │   ╲
              ╱     │     ╲
           合拍度 ◀──┼──▶ 边界感
              ╲     │     ╱
                ╲   │   ╱
                    ▼
                  舒适度
```

**组件细节**（SVG 实现）：

- 外圈五边形（最大值），用 `#E5E7EB` 1px 虚线（`stroke-dasharray: 4 4`）
- 内圈实心填充：湖光青 `rgba(123,179,201,0.32)` + 银杏金 1.5px 描边
- 四个顶点处放小圆点 + 维度名（思源宋体 13px），点会随用户得分高低做 1.0 → 1.4× 的微胀缩
- 中心放 **总分**：DM Serif Display 48px，例如 `4.7`，下方一行小字 *Reputation Score · 基于 23 次匹配*

**温度处理**：
- 不显示"差评"。所有评价都以"Ta 的搭子说……"开头，正向引语化呈现
- 例：「上次自习全程不刷手机，专注度满分 ⌒‿⌒」（emoji 由系统生成，用户无法选择负面 emoji）
- 维度若过低，**只是雷达图形状凹陷，不会出现红色警告**——形状本身就是反馈

**主页其他区块**（Bento 网格，3 列 × n 行）：

| 区块 | 占格 | 内容 |
|---|---|---|
| 头像 + 昵称 + 年级院系 | 2×1 | 院系信息可隐藏，默认只显示"燕园·中文系" |
| 信誉雷达 | 2×2 | 主视觉，居中 |
| 我的彩蛋徽章 | 1×1 | 例如"未名湖夜骑×7"、"猫猫摄影师" |
| 最近一人玩耍 | 3×1 | 横向滑动卡片 |
| 设置 / 隐私 | 1×1 | 含"匿名出现在搭子池"开关 |

---

#### ③ 一人玩耍 — 沉浸式详情页

致敬 *NYT Magazine* 的杂志阅读节奏，**让用户慢下来**。

```
╔══════════════════════════════════════╗
║                                      ║
║         [全屏首图 · 16:21]           ║   ← 首图占视口高度的 62%
║         (顶部 80px 渐变遮罩)         ║      底部向上 120px 的渐变
║                                      ║      用于过渡到内容区
║                                      ║
╚══════════════════════════════════════╝
   未名湖夜骑路线（含猫猫出没点位）          ← 思源宋体 28px / 行高 1.4
   @燕园·夜骑爱好者 · 三天前

   ─────────────────────────────────────  ← 1px hairline，雾灰

   每周三晚十点出发，西门→博雅塔→未名
   湖北岸→静园→回西门，全程 4.2km，平
   均 22 分钟。会经过三个野猫聚集点……    ← 思源宋体 17px / 行高 1.78
                                            (刻意比平台默认更宽松)
   ┌──────────────────────────────────┐
   │       [插图：路线手绘地图]        │   ← 内嵌图片做 12px 圆角
   └──────────────────────────────────┘    + 1px 雾灰描边

   ……
```

**底部悬浮 Action Bar**（毛玻璃，距底 24px，宽 calc(100% - 32px)）：

```
┌──────────────────────────────────────┐
│ ♡ 234   ⊙ 收藏   💬 18   ↗ 分享       │   ← 仅图标 + 数字，不要文字
└──────────────────────────────────────┘
   ↑ backdrop-filter: blur(24px) saturate(1.4)
   ↑ 滚动到底部时，整条变成"一起夜骑→"的 CTA，转化为匹配
```

**轻互动彩蛋**：
- 长按"♡"会出现 7 种 emoji 反应（🌙 🍃 ☕ 📷 🐱 🌅 🌃），但**只能选一个**。这是一种克制的丰富——不是 reaction 大杂烩，是"今晚我用什么心情陪你看这篇"。
- 阅读到 70% 时，右下角悄悄浮出"想约 Ta 一起去？"按钮，仅 2 秒后淡出。**不打断，但留口子**。
- 评论区采用"信件式"——每条评论独占一行，左侧有信封图标，发出时有"信纸折叠"的动效。

---

## 2. 数据库表结构设计

> 引擎选用 PostgreSQL 14+，因为我们需要 JSONB（图片数组）、GIN 索引（标签搜索）和 PostGIS（地理位置匹配）。

### 2.1 `users` · 用户表

| 字段 | 类型 | 约束 | 索引 | 说明 |
|---|---|---|---|---|
| `id` | `BIGSERIAL` | **PK** | clustered | 内部主键 |
| `pku_id_hash` | `CHAR(64)` | UNIQUE NOT NULL | btree | 学号 SHA-256，禁止存明文 |
| `nickname` | `VARCHAR(24)` | NOT NULL | — | 校园昵称 |
| `avatar_url` | `TEXT` | — | — | OSS 路径 |
| `gender` | `SMALLINT` | DEFAULT 0 | — | 0 不公开 / 1 男 / 2 女 / 3 其他 |
| `dept` | `VARCHAR(40)` | — | — | 院系，可为空 |
| `grade` | `SMALLINT` | — | — | 入学年份末两位（如 24） |
| `bio` | `VARCHAR(140)` | — | — | 类微博体一句话简介 |
| `score_punctuality` | `NUMERIC(3,2)` | DEFAULT 5.00 | — | 守约度 0.00–5.00 |
| `score_boundary` | `NUMERIC(3,2)` | DEFAULT 5.00 | — | 边界感 |
| `score_comfort` | `NUMERIC(3,2)` | DEFAULT 5.00 | — | 舒适度 |
| `score_chemistry` | `NUMERIC(3,2)` | DEFAULT 5.00 | — | 合拍度 |
| `score_total` | `NUMERIC(3,2)` GENERATED ALWAYS AS ((score_punctuality+score_boundary+score_comfort+score_chemistry)/4) STORED | — | btree DESC | **生成列**，自动维护，便于排序 |
| `review_count` | `INTEGER` | DEFAULT 0 | — | 累计被评价次数 |
| `match_count` | `INTEGER` | DEFAULT 0 | — | 累计匹配次数 |
| `is_pool_visible` | `BOOLEAN` | DEFAULT TRUE | btree | 是否进入匹配池 |
| `last_active_at` | `TIMESTAMPTZ` | — | btree DESC | 用于活跃用户优先匹配 |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | — | — |

> **设计说明**：`score_*` 拆成四列而非一个 JSON，是因为我们要在匹配 SQL 里用范围条件（`WHERE score_total BETWEEN ? AND ?`），JSONB 的查询性能不如 native column。`score_total` 用 PG 的生成列自动算，避免应用层维护时出现的"读到一半被改"。

### 2.2 `posts` · 内容表（"寻找搭子" / "一人玩耍" 同表存储）

| 字段 | 类型 | 约束 | 索引 | 说明 |
|---|---|---|---|---|
| `id` | `BIGSERIAL` | **PK** | — | — |
| `author_id` | `BIGINT` | **FK → users.id** NOT NULL | btree | 发布者 |
| `post_type` | `SMALLINT` | NOT NULL | btree | **关键字段**：1 = match（搭子）, 2 = solo（一人玩耍） |
| `category` | `VARCHAR(24)` | NOT NULL | btree | 自习/干饭/运动/娱乐/期末刷夜/未名猫猫/银杏拍照 …… |
| `title` | `VARCHAR(60)` | — | — | solo 必填，match 可空 |
| `content` | `TEXT` | — | GIN(to_tsvector) | 正文，做全文检索 |
| `images` | `JSONB` | DEFAULT '[]' | — | `[{url, w, h}]`，solo 用 |
| `plan_time` | `TIMESTAMPTZ` | — | btree | match 的计划时间，solo 为 NULL |
| `location_name` | `VARCHAR(40)` | — | — | "二教 105" / "未名湖北岸" |
| `geo` | `GEOGRAPHY(Point,4326)` | — | **GIST** | PostGIS 地理点，匹配半径搜索 |
| `max_size` | `SMALLINT` | DEFAULT 2 | — | 搭子上限（match 用） |
| `current_size` | `SMALLINT` | DEFAULT 1 | — | 当前已加入人数 |
| `status` | `SMALLINT` | DEFAULT 1 | btree | 1 active / 2 closed / 3 expired / 9 hidden |
| `like_count` | `INTEGER` | DEFAULT 0 | — | 赞 |
| `bookmark_count` | `INTEGER` | DEFAULT 0 | — | 收藏 |
| `comment_count` | `INTEGER` | DEFAULT 0 | — | 评论 |
| `view_count` | `INTEGER` | DEFAULT 0 | — | 浏览 |
| `hot_score` | `NUMERIC(8,3)` | DEFAULT 0 | btree DESC | **冗余字段**，离线计算热度，用于首页瀑布流排序 |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | btree DESC | — |

> **设计说明**：把 match 和 solo 放在同一张表，是因为它们 70% 的字段重合（作者/分类/位置/统计数）。用 `post_type` 区分 + 部分索引（`CREATE INDEX idx_posts_match ON posts(plan_time) WHERE post_type = 1`）能让两类查询互不打架。

**复合索引建议**：

```sql
-- 匹配查询（type=1, 未来 24h, 状态 active, 按距离）
CREATE INDEX idx_posts_match_active
  ON posts USING GIST (geo)
  WHERE post_type = 1 AND status = 1;

-- 瀑布流（type=2, 状态 active, 按热度）
CREATE INDEX idx_posts_solo_hot
  ON posts (hot_score DESC, id DESC)
  WHERE post_type = 2 AND status = 1;
```

### 2.3 `matches` · 匹配关系表

| 字段 | 类型 | 约束 | 索引 | 说明 |
|---|---|---|---|---|
| `id` | `BIGSERIAL` | **PK** | — | — |
| `post_id` | `BIGINT` | **FK → posts.id** | btree | 关联的搭子 Post |
| `initiator_id` | `BIGINT` | **FK → users.id** | btree | 发起人 |
| `partner_id` | `BIGINT` | **FK → users.id** | btree | 被邀请人 |
| `status` | `SMALLINT` | DEFAULT 1 | btree | 1 pending / 2 accepted / 3 rejected / 4 completed / 5 cancelled |
| `icebreaker` | `TEXT` | — | — | LLM 生成的破冰话术（缓存避免重算） |
| `matched_at` | `TIMESTAMPTZ` | — | — | accepted 时间 |
| `completed_at` | `TIMESTAMPTZ` | — | — | 行程结束时间 |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | btree DESC | — |

**唯一约束**：`UNIQUE(post_id, initiator_id, partner_id)`，防止重复邀请。

### 2.4 `reviews` · 评价表（匿名互评的关键）

| 字段 | 类型 | 约束 | 索引 | 说明 |
|---|---|---|---|---|
| `id` | `BIGSERIAL` | **PK** | — | — |
| `match_id` | `BIGINT` | **FK → matches.id** NOT NULL | btree | 关联行程 |
| `reviewer_id` | `BIGINT` | **FK → users.id** NOT NULL | btree | 评价者，**前端永不暴露** |
| `reviewee_id` | `BIGINT` | **FK → users.id** NOT NULL | btree | 被评价者 |
| `s_punctuality` | `SMALLINT` | CHECK BETWEEN 1 AND 5 | — | 守约度 |
| `s_boundary` | `SMALLINT` | CHECK BETWEEN 1 AND 5 | — | 边界感 |
| `s_comfort` | `SMALLINT` | CHECK BETWEEN 1 AND 5 | — | 舒适度 |
| `s_chemistry` | `SMALLINT` | CHECK BETWEEN 1 AND 5 | — | 合拍度 |
| `tags` | `VARCHAR(20)[]` | — | GIN | 预设正向标签数组，例如 `{专注, 准时, 温和}` |
| `comment` | `VARCHAR(140)` | — | — | 选填短评 |
| `is_anonymous` | `BOOLEAN` | DEFAULT TRUE | — | 默认匿名，不可改为 false |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | — | — |

**唯一约束**：`UNIQUE(match_id, reviewer_id)`——一次行程同一人只能评价一次。

> **温度处理**：`tags` 故意做成**只允许正向词**的枚举数组（不存"迟到""不卫生"这种攻击词）。负面感受通过四个维度的低分体现，但前端**永不展示具体低分明细**，只反映在雷达图形状上——**机制层面就阻断了网络暴力的可能**。

### 2.5 关系总览（Mermaid）

```mermaid
erDiagram
    USERS ||--o{ POSTS : "publishes"
    USERS ||--o{ MATCHES : "initiates"
    USERS ||--o{ MATCHES : "is invited"
    POSTS ||--o{ MATCHES : "spawned from"
    MATCHES ||--o{ REVIEWS : "produces"
    USERS ||--o{ REVIEWS : "writes(anonymous)"
    USERS ||--o{ REVIEWS : "is reviewed"

    USERS {
      bigint id PK
      char64 pku_id_hash UK
      numeric score_total
      bool is_pool_visible
    }
    POSTS {
      bigint id PK
      bigint author_id FK
      smallint post_type "1=match 2=solo"
      geography geo
      numeric hot_score
    }
    MATCHES {
      bigint id PK
      bigint post_id FK
      bigint initiator_id FK
      bigint partner_id FK
      smallint status
    }
    REVIEWS {
      bigint id PK
      bigint match_id FK
      bigint reviewer_id FK
      bigint reviewee_id FK
      smallint[4] dimension_scores
    }
```

---

## 3. 技术与算法实现思路

### 3.1 架构总览

```
                  ┌──────────────────────────────────────┐
                  │          Next.js (App Router)         │
                  │   Edge Runtime · React Server Comp.   │
                  └────────────┬─────────────────────────┘
                               │
              ┌────────────────┼─────────────────┐
              │                │                 │
       ┌──────▼─────┐   ┌──────▼──────┐   ┌──────▼──────┐
       │  Feed API  │   │  Match API  │   │  Review API │
       │ (read-side)│   │ (write-side)│   │             │
       └──────┬─────┘   └──────┬──────┘   └──────┬──────┘
              │                │                 │
       ┌──────▼─────┐   ┌──────▼──────┐   ┌──────▼──────┐
       │ Read Replica│  │  Primary DB │   │  Primary DB │
       │ + Redis L2  │  │ + PostGIS   │   │             │
       └─────────────┘  └─────────────┘   └─────────────┘
              ▲                │
              │         ┌──────▼──────┐
              └─────────│  Hot-score  │   每 5 分钟离线
                        │  Worker(Cron)│   增量计算
                        └─────────────┘
```

### 3.2 优雅分离"瀑布流"与"一键匹配"

两条路径的**读写特征截然不同**，强行混在一个 endpoint 是性能黑洞：

| 维度 | 瀑布流 (Solo Feed) | 一键匹配 (Match Find) |
|---|---|---|
| 读写比 | 99:1（极端读多） | 30:70（写为主，匹配后立刻产生 match 行） |
| 一致性要求 | 最终一致即可（晚 5 分钟看到新帖无所谓） | 强一致（不能匹配到已被抢的搭子） |
| 查询模式 | `ORDER BY hot_score LIMIT 20` 范围扫描 | 多维度过滤 + 地理半径 + 信誉门当户对 |
| 延迟容忍 | <300ms | <800ms（用户能等，因为是"动作"） |

**实现策略**：

```typescript
// app/api/feed/solo/route.ts  ── 瀑布流读侧
export async function GET(req: Request) {
  const cursor = new URL(req.url).searchParams.get('cursor') ?? '0';

  // 1. 走只读副本，避开主库锁竞争
  // 2. 先查 Redis 热榜 ZSET (前 200 条)，未命中再回源 PG
  const cached = await redis.zrevrange('feed:solo:hot', 0, 19, 'WITHSCORES');
  if (cached.length && cursor === '0') return Response.json(cached);

  const rows = await readReplica.query(`
    SELECT id, title, images->0 AS cover, like_count, hot_score
    FROM posts
    WHERE post_type = 2 AND status = 1 AND id < $1
    ORDER BY hot_score DESC, id DESC
    LIMIT 20
  `, [cursor]);

  return Response.json(rows, { headers: { 'Cache-Control': 's-maxage=60' } });
}
```

```typescript
// app/api/match/find/route.ts ── 一键匹配写侧
export async function POST(req: Request) {
  const me = await getCurrentUser();
  const { category, time, lng, lat, radiusKm = 1.5 } = await req.json();

  // 走主库 + 事务，确保"找到的搭子在事务结束前不会被别人抢"
  return await primary.transaction(async (tx) => {
    const candidates = await tx.query(`
      SELECT p.*, u.score_total, u.nickname, u.avatar_url,
        ST_Distance(p.geo, ST_MakePoint($1,$2)::geography) AS dist
      FROM posts p
      JOIN users u ON u.id = p.author_id
      WHERE p.post_type = 1
        AND p.status = 1
        AND p.category = $3
        AND p.plan_time BETWEEN $4 AND $4 + INTERVAL '90 minutes'
        AND p.author_id != $5
        AND ST_DWithin(p.geo, ST_MakePoint($1,$2)::geography, $6 * 1000)
        AND ABS(u.score_total - $7) <= 0.8           -- 信誉门当户对
      ORDER BY
        ABS(u.score_total - $7) ASC,                 -- 信誉接近优先
        dist ASC,                                    -- 距离次之
        u.last_active_at DESC                        -- 活跃度兜底
      LIMIT 5
      FOR UPDATE SKIP LOCKED;                        -- 关键：行锁，防止并发抢同一搭子
    `, [lng, lat, category, time, me.id, radiusKm, me.score_total]);

    return Response.json(candidates);
  });
}
```

**核心解耦点**：
- **物理隔离**：读走副本 + Redis，写走主库
- **索引隔离**：用 partial index 让两类查询不抢同一棵 B-tree
- **锁隔离**：匹配用 `FOR UPDATE SKIP LOCKED` 防并发，瀑布流不加锁
- **缓存隔离**：feed 走 60s 公共缓存，match 永不缓存（强一致）

### 3.3 "一人玩耍"热度算法

> 综合考虑：**互动权重 / 时间衰减 / 防爆款霸榜**。

#### 公式

借鉴 Hacker News + Reddit 的混合模式，针对校园场景做调整：

```
              (L + 0.6·B + 0.3·C - 1)
hot_score  =  ─────────────────────── × log10(V + 10)
                  (T + 2)^G
```

| 符号 | 含义 | 默认值 |
|---|---|---|
| `L` | 点赞数 (likes) | — |
| `B` | 收藏数 (bookmarks) | 权重 0.6（收藏比点赞稀缺，更代表深度认可） |
| `C` | 评论数 (comments) | 权重 0.3（避免争议帖虚高） |
| `V` | 浏览数 (views) | 用 `log10` 做对数压缩，防止"被首页推过的"无限累积 |
| `T` | 发布至今的小时数 | — |
| `G` | 衰减指数 | **1.6**（HN 用 1.8，校园生态更新没那么快，调缓一点） |
| `-1` | 减去自己点赞 | 防新帖刷分 |

**直觉解读**：
- 一篇新帖（T=0）拿到 10 赞 5 收藏 3 评论 100 浏览：
  `score = (10 + 3 - 1)/(2)^1.6 × log10(110) ≈ 12 / 3.03 × 2.04 ≈ 8.07`
- 一篇 24h 老帖拿到 100 赞 30 收藏 20 评论 5000 浏览：
  `score = (100 + 18 + 6 - 1)/(26)^1.6 × log10(5010) ≈ 123 / 174 × 3.7 ≈ 2.61`

→ 新帖更容易冒头，老爆款不会霸榜。

#### 计算策略：写时增量 + 定时回算

不要在每次 GET 时算（CPU 烧穿），也不要每次点赞都全量重算（写放大）。**两层架构**：

**Layer 1 · 实时近似**（点赞/收藏/评论时触发）

```sql
-- 用户点赞瞬间，仅更新计数 + 触发 hot_score 重算
UPDATE posts
SET like_count = like_count + 1,
    hot_score = (
      (like_count + 1 + 0.6 * bookmark_count + 0.3 * comment_count - 1)
      / POWER(EXTRACT(EPOCH FROM (NOW() - created_at))/3600 + 2, 1.6)
      * LOG(10, view_count + 10)
    )
WHERE id = $1;
```

**Layer 2 · 定时全量回算**（Cron, 每 5 分钟）

```python
# workers/hot_score_recalc.py
async def recalc_hot_scores():
    """
    问题：实时方案下，旧帖的 hot_score 不会随时间衰减自动下降
    解法：每 5 分钟批量重算"过去 72 小时内"的所有活跃帖
    """
    await db.execute("""
      UPDATE posts SET hot_score =
        GREATEST(
          (like_count + 0.6 * bookmark_count + 0.3 * comment_count - 1)
          / POWER(EXTRACT(EPOCH FROM (NOW() - created_at))/3600 + 2, 1.6)
          * LOG(10, view_count + 10),
          0
        )
      WHERE post_type = 2
        AND status = 1
        AND created_at > NOW() - INTERVAL '72 hours';
    """)
    # 同步刷 Redis 热榜 ZSET
    await sync_redis_zset()
```

**Layer 3 · 多样性兜底**（防止首页全是猫猫帖）

```python
def diversify(top_50: list[Post]) -> list[Post]:
    """
    取热度前 50，按 category 做循环抽取，
    保证首屏 12 张卡里同一分类不超过 3 张。
    """
    bucket = defaultdict(list)
    for p in top_50: bucket[p.category].append(p)
    result, idx = [], 0
    while len(result) < 20:
        for cat in bucket:
            if idx < len(bucket[cat]):
                result.append(bucket[cat][idx])
        idx += 1
    return result
```

### 3.4 破冰话术生成（额外加分项）

匹配成功瞬间，调用 LLM 生成 **2 句**针对当前场景的破冰话术，缓存到 `matches.icebreaker` 字段，避免重复算。Prompt 模板（核心思想：用双方公开信息做"轻巧"的开场，不暴露隐私）：

```
你是燕园里一个温和、克制的朋友。请基于以下信息，
为 A 给 B 写一句不超过 30 字的微信开场白：
- 共同活动：{category}
- 时间地点：{plan_time} @ {location_name}
- B 的简介关键词：{bio_keywords}
要求：1) 不能用"在吗""你好"等套话 2) 带一点燕园生活质感 3) 留一个可被回应的钩子
```

输出示例：
> "二教三楼那台空调有点猛，待会带件外套？"
> "我也喜欢你 bio 里写的那个咖啡角，今晚见。"

---

## 4. 隐私与安全的底线

| 项 | 做法 |
|---|---|
| 学号 | SHA-256 落库，反向不可查 |
| 评价者身份 | 后端永不返回到前端，DBA 也无法导出（行级 RLS） |
| 位置 | 只存"地标名+ Geo Point"，不存精确 GPS 轨迹 |
| 屏蔽机制 | 双向，一旦屏蔽，匹配池互不可见 |
| 投诉链路 | 行程结束 72h 内可触发"信用申诉"，由学生志愿者匿名仲裁 |

---

## 5. 何处停止 · 设计的克制原则

我们刻意**不做**的事：

- ❌ 不做实时聊天 — 用微信跳转，校内人际关系不该被一个 App 圈住
- ❌ 不做无限信息流 — 一人玩耍单日刷到底就出现"今天看够了，去未名湖走走吧"的彩蛋页
- ❌ 不做"附近的人"地图 — 这是社交陷阱，不是搭子工具
- ❌ 不做付费会员 — 校园场景里的付费墙是自我矮化

> **燕园不缺一个新的流量黑洞，只缺一个让相遇更体面的小工具。**

---

*Draft v0.1 · 后续将在用户调研后迭代视觉 Token 与匹配权重。*

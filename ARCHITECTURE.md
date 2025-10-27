# 系统架构说明

## 📊 数据库架构

### 数据表结构

```
┌─────────────────────────────┐
│      colleges (学院表)       │
├─────────────────────────────┤
│ id          INTEGER PK      │
│ name        TEXT UNIQUE ✓   │ ← 学院名称必须唯一
│ createdAt   DATETIME        │
│ updatedAt   DATETIME        │
└─────────────────────────────┘
         │
         │ 1:N (一对多)
         ├─────────────────────────────┐
         │                             │
         ▼                             ▼
┌─────────────────────────────┐  ┌─────────────────────────────┐
│      labs (实验室表)         │  │      users (用户表)          │
├─────────────────────────────┤  ├─────────────────────────────┤
│ id          INTEGER PK      │  │ id          INTEGER PK      │
│ name        TEXT            │  │ name        TEXT            │
│ collegeId   INTEGER FK ✓    │──│ username    TEXT UNIQUE ✓   │
│ createdAt   DATETIME        │  │ password    TEXT            │
│ updatedAt   DATETIME        │  │ role        TEXT            │
└─────────────────────────────┘  │   - 校级管理员               │
         │                        │   - 学院负责人               │
         │ 1:N (一对多)           │   - 实验室负责人             │
         │                        │ collegeId   INTEGER FK      │
         └───────────────────────>│ labId       INTEGER FK      │
                                  │ createdAt   DATETIME        │
                                  │ updatedAt   DATETIME        │
                                  └─────────────────────────────┘
```

### 关系说明

1. **College → Lab (一对多)**
   - 一个学院可以包含多个实验室
   - 每个实验室必须属于一个学院 (collegeId 必填)
   - 删除学院时,其下属实验室会被级联删除 (CASCADE)

2. **College → User (一对多)**
   - 一个学院可以有多个用户
   - 用户可以选择性地关联学院 (collegeId 可选)
   - 删除学院时,相关用户的 collegeId 会被设为 NULL (SET NULL)

3. **Lab → User (一对多)**
   - 一个实验室可以有多个用户
   - 用户可以选择性地关联实验室 (labId 可选)
   - 删除实验室时,相关用户的 labId 会被设为 NULL (SET NULL)

### 用户角色与关联规则

| 角色         | collegeId | labId | 说明                    |
|--------------|-----------|-------|-------------------------|
| 校级管理员   | NULL      | NULL  | 不归属任何部门          |
| 学院负责人   | ✓ 必填    | NULL  | 归属于指定学院          |
| 实验室负责人 | ✓ 必填    | ✓ 必填 | 归属于学院和实验室      |

## 🏗️ 技术架构

### 前端技术栈
```
Next.js 15 (App Router)
├── React 19
├── TypeScript
└── Tailwind CSS
```

### 后端技术栈
```
Next.js API Routes
├── Prisma ORM
├── SQLite Database
└── (可扩展) NextAuth.js
```

### 项目结构
```
datadealer/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 根布局组件
│   ├── page.tsx             # 首页 (/)
│   ├── data/                # 数据总览页面
│   │   └── page.tsx         # (/data)
│   └── globals.css          # 全局样式
├── lib/                     # 工具库
│   └── prisma.ts            # Prisma 客户端单例
├── prisma/                  # 数据库相关
│   ├── schema.prisma        # 数据模型定义 ⭐
│   ├── dev.db               # SQLite 数据库文件
│   └── seed.sql             # 示例数据
├── public/                  # 静态资源
├── .env                     # 环境变量
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
└── tailwind.config.ts       # Tailwind 配置
```

## 🔄 数据流

### 数据读取流程
```
用户访问页面
    ↓
Next.js Server Component
    ↓
Prisma Client Query
    ↓
SQLite Database
    ↓
返回数据
    ↓
渲染页面
```

### 数据写入流程 (Prisma Studio)
```
用户操作 Prisma Studio
    ↓
Prisma Client Mutation
    ↓
验证数据约束
    ↓
SQLite Database
    ↓
返回结果
```

## 🔐 数据完整性

### 约束类型

1. **唯一性约束 (UNIQUE)**
   - `colleges.name`: 学院名称唯一
   - `users.username`: 登录账号唯一

2. **外键约束 (FOREIGN KEY)**
   - `labs.collegeId` → `colleges.id`
   - `users.collegeId` → `colleges.id`
   - `users.labId` → `labs.id`

3. **级联操作**
   - DELETE College → CASCADE 删除 Labs
   - DELETE College → SET NULL User.collegeId
   - DELETE Lab → SET NULL User.labId

## 🚀 扩展性设计

### 可扩展点

1. **数据库迁移**
   - 当前: SQLite (单文件,适合开发)
   - 未来: PostgreSQL/MySQL (生产环境)
   - 只需修改 `prisma/schema.prisma` 的 `datasource`

2. **认证系统**
   - 集成 NextAuth.js
   - 基于角色的权限控制 (RBAC)
   - Session 管理

3. **API 层**
   - 添加 RESTful API (app/api/)
   - 或 GraphQL API
   - 数据验证和错误处理

4. **额外数据模型**
   - 数据上报表单
   - 审核记录
   - 文件附件
   - 操作日志

## 📈 性能优化建议

1. **数据库索引**
   - 已有: name, username (自动创建)
   - 可添加: role, collegeId, labId

2. **查询优化**
   - 使用 Prisma 的 `include` 进行关联查询
   - 使用 `select` 只查询需要的字段
   - 添加分页功能

3. **缓存策略**
   - Next.js 静态生成 (SSG)
   - 增量静态再生成 (ISR)
   - Redis 缓存热点数据

## 🔒 安全建议

1. **密码安全**
   - 使用 bcrypt 加密密码
   - 最小长度限制
   - 复杂度要求

2. **输入验证**
   - 使用 Zod/Yup 验证表单
   - SQL 注入防护 (Prisma 自动处理)
   - XSS 防护

3. **权限控制**
   - 基于角色的访问控制
   - API 路由保护
   - 敏感操作审计

## 📊 监控与日志

建议添加:
- 操作日志表 (记录增删改操作)
- 错误日志
- 性能监控
- 用户行为分析

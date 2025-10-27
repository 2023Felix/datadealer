# 高校数据上报系统

这是一个基于 Next.js + TypeScript + Prisma 构建的高校数据上报与管理系统。

## 📊 核心数据模型

系统包含三个核心数据表:

### 1. 学院表 (College)
- **学院名称**: 文本类型,必须唯一
- **关系**: 一个学院可以包含多个实验室和用户

### 2. 实验室表 (Lab)  
- **实验室名称**: 文本类型
- **所属学院**: 关联到学院表(必填)
- **关系**: 每个实验室必须归属于一个学院

### 3. 用户表 (User)
- **用户姓名**: 文本类型
- **登录账号**: 文本类型,必须唯一
- **登录密码**: 密码类型(加密存储)
- **角色**: 选项类型,包含:
  - 校级管理员
  - 学院负责人
  - 实验室负责人
- **归属部门**: 可关联到学院或实验室

## 🗂️ 数据关系

```
学院 (College)
  ├─→ 实验室 (Lab) - 一对多
  └─→ 用户 (User) - 一对多

实验室 (Lab)
  └─→ 用户 (User) - 一对多
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 初始化数据库

```bash
# 生成 Prisma Client
npm run db:generate

# 推送数据库结构
npm run db:push
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看系统

### 4. 使用数据库管理界面 (可选)

```bash
npm run db:studio
```

这将打开 Prisma Studio,可以通过图形界面管理数据

## 📁 项目结构

```
datadealer/
├── app/                    # Next.js 应用目录
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── prisma/                # Prisma 配置
│   └── schema.prisma      # 数据模型定义 ⭐ 核心文件
├── lib/                   # 工具库
│   └── prisma.ts         # Prisma 客户端实例
├── package.json          # 项目配置
└── .env                  # 环境变量
```

## 🔑 核心文件说明

### `prisma/schema.prisma`
这是最重要的文件,定义了所有数据表结构和关系:
- College: 学院表
- Lab: 实验室表  
- User: 用户表

所有的字段、关系和约束都在这个文件中定义。

## 💾 数据库

系统默认使用 SQLite 数据库 (`prisma/dev.db`),非常适合:
- 快速开发和测试
- 无需额外安装数据库服务
- 数据以文件形式存储,方便备份

如需切换到 PostgreSQL 或 MySQL,只需修改 `prisma/schema.prisma` 中的 `datasource` 配置。

## 🛠️ 可用命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run db:generate` - 生成 Prisma Client
- `npm run db:push` - 推送数据库结构更改
- `npm run db:studio` - 打开数据库管理界面

## 📝 下一步开发建议

1. **添加数据管理页面**: 创建学院、实验室、用户的增删改查界面
2. **实现用户认证**: 使用 NextAuth.js 实现登录功能
3. **权限控制**: 根据用户角色限制访问权限
4. **数据上报功能**: 添加数据填报和审核流程
5. **数据统计**: 添加数据可视化和统计分析

## 🎯 技术栈

- **框架**: Next.js 15 (React 19)
- **语言**: TypeScript
- **数据库 ORM**: Prisma
- **样式**: Tailwind CSS
- **数据库**: SQLite (可切换)

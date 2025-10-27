# 快速开始指南

## ✅ 已完成的工作

### 1. 项目初始化
- ✅ Next.js + TypeScript 项目搭建完成
- ✅ Tailwind CSS 样式配置完成
- ✅ Prisma ORM 配置完成
- ✅ SQLite 数据库创建完成

### 2. 数据模型创建
已成功创建三个核心数据表:

#### 📋 学院表 (College)
```prisma
model College {
  id        Int      @id @default(autoincrement())
  name      String   @unique  // 学院名称,必须唯一
  labs      Lab[]    // 一对多:实验室
  users     User[]   // 一对多:用户
}
```

#### 🔬 实验室表 (Lab)
```prisma
model Lab {
  id         Int      @id @default(autoincrement())
  name       String   // 实验室名称
  collegeId  Int      // 所属学院ID
  college    College  @relation(...)  // 多对一:学院
  users      User[]   // 一对多:用户
}
```

#### 👥 用户表 (User)
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String   // 用户姓名
  username  String   @unique  // 登录账号,唯一
  password  String   // 登录密码
  role      String   // 角色:校级管理员/学院负责人/实验室负责人
  collegeId Int?     // 所属学院(可选)
  labId     Int?     // 所属实验室(可选)
}
```

### 3. 页面创建
- ✅ 首页:系统介绍和功能说明
- ✅ 数据总览页:展示所有学院、实验室、用户数据

## 🚀 如何使用

### 1. 查看系统
开发服务器已启动,点击预览按钮即可查看系统界面。

### 2. 管理数据(图形化界面)
打开 Prisma Studio - 这是一个**可视化数据库管理工具**,完全**无需编程**:

```bash
npm run db:studio
```

这将打开一个网页界面(通常是 http://localhost:5555),你可以:
- 📝 添加学院、实验室、用户
- ✏️ 编辑现有数据
- 🗑️ 删除数据
- 👀 查看数据关系

**完全图形化操作,就像使用 Excel 一样简单!**

### 3. 添加示例数据
如果想快速添加一些测试数据,可以在 Prisma Studio 中手动添加,或者执行:

```bash
# 进入数据库目录
cd prisma

# 使用 SQLite 命令行工具导入示例数据
sqlite3 dev.db < seed.sql
```

## 📊 数据关系说明

```
学院 (College)
  ├─→ 可以有多个实验室
  └─→ 可以有多个用户(学院负责人)

实验室 (Lab)
  ├─→ 必须属于一个学院
  └─→ 可以有多个用户(实验室负责人)

用户 (User)
  ├─→ 可以属于一个学院(学院负责人)
  ├─→ 可以属于一个实验室(实验室负责人)
  └─→ 可以不属于任何部门(校级管理员)
```

## 🎯 下一步开发建议

1. **用户认证系统**
   - 添加登录/登出功能
   - 基于角色的权限控制

2. **数据录入表单**
   - 学院信息录入表单
   - 实验室信息录入表单
   - 用户信息录入表单

3. **数据统计与报表**
   - 各学院实验室统计
   - 用户分布统计
   - 数据可视化图表

4. **数据上报流程**
   - 设计上报表单
   - 审核流程
   - 数据导出功能

## 📁 重要文件位置

- **数据模型定义**: `prisma/schema.prisma` ⭐ 核心文件
- **数据库文件**: `prisma/dev.db` (SQLite 数据库)
- **环境配置**: `.env`
- **首页**: `app/page.tsx`
- **数据总览页**: `app/data/page.tsx`
- **Prisma 客户端**: `lib/prisma.ts`

## 💡 使用提示

### 如何修改数据结构?

1. 编辑 `prisma/schema.prisma` 文件
2. 运行 `npm run db:push` 应用更改
3. 数据库结构会自动更新

### 如何备份数据?

只需复制 `prisma/dev.db` 文件即可,所有数据都在这个文件里。

### 如何切换到其他数据库?

编辑 `prisma/schema.prisma` 的 `datasource` 部分:
- PostgreSQL: `provider = "postgresql"`
- MySQL: `provider = "mysql"`
- SQL Server: `provider = "sqlserver"`

## 🎉 总结

你现在拥有一个完整的高校数据上报系统基础架构:
- ✅ 三个核心数据表已创建
- ✅ 数据关系已建立
- ✅ 可视化管理工具可用(Prisma Studio)
- ✅ 基础页面已完成
- ✅ 开发环境已就绪

所有数据操作都可以通过 Prisma Studio 的**图形化界面**完成,完全无需编程!

# 上传项目到 GitHub 指南

## 📝 准备工作

✅ 代码已提交到本地 Git 仓库
✅ 敏感信息已排除 (.env 文件不会上传)
✅ 数据库文件已排除 (dev.db 不会上传)

## 🚀 上传步骤

### 方法一: 通过 GitHub 网页端创建仓库 (推荐,最简单)

#### 1. 在 GitHub 创建新仓库

1. 访问 GitHub: https://github.com
2. 点击右上角的 **"+"** 按钮 → **"New repository"**
3. 填写仓库信息:
   - **Repository name**: `datadealer` (或你想要的名字)
   - **Description**: `高校数据上报系统 - 基于 Next.js + Prisma`
   - **Public/Private**: 选择公开或私有
   - ⚠️ **不要**勾选 "Initialize this repository with a README"
   - ⚠️ **不要**添加 .gitignore 或 license (我们已经有了)
4. 点击 **"Create repository"**

#### 2. 关联远程仓库并推送

GitHub 会显示操作指令,在终端执行以下命令:

```bash
# 方式1: 如果你使用 HTTPS
git remote add origin https://github.com/你的用户名/datadealer.git
git branch -M main
git push -u origin main

# 方式2: 如果你使用 SSH (推荐,不需要每次输入密码)
git remote add origin git@github.com:你的用户名/datadealer.git
git branch -M main
git push -u origin main
```

**示例** (替换 `你的用户名` 为实际用户名):
```bash
git remote add origin https://github.com/zhangsan/datadealer.git
git branch -M main
git push -u origin main
```

#### 3. 验证上传成功

访问你的 GitHub 仓库页面,应该能看到所有文件已上传。

---

### 方法二: 通过 GitHub CLI (需要先安装)

如果你安装了 GitHub CLI (`gh` 命令):

```bash
# 1. 登录 GitHub (如果还没登录)
gh auth login

# 2. 创建仓库并推送
gh repo create datadealer --public --source=. --push

# 或创建私有仓库
gh repo create datadealer --private --source=. --push
```

---

## 📋 完整命令清单

### 在终端执行以下命令:

```bash
# 进入项目目录
cd /Volumes/GameDisk/Project/datadealer

# 查看当前状态 (确认已提交)
git status

# 添加远程仓库 (替换为你的 GitHub 用户名)
git remote add origin https://github.com/你的用户名/datadealer.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

---

## ⚠️ 注意事项

1. **敏感信息已保护**
   - `.env` 文件不会上传 (包含数据库连接等敏感信息)
   - 数据库文件 `prisma/dev.db` 不会上传
   - 提供了 `.env.example` 作为配置模板

2. **首次推送可能需要身份验证**
   - HTTPS 方式: 需要输入 GitHub 用户名和密码/Token
   - SSH 方式: 需要配置 SSH 密钥 (推荐)

3. **配置 SSH 密钥** (推荐,一次配置永久使用)
   ```bash
   # 生成 SSH 密钥
   ssh-keygen -t ed25519 -C "你的邮箱@example.com"
   
   # 查看公钥并复制
   cat ~/.ssh/id_ed25519.pub
   
   # 然后到 GitHub 设置中添加 SSH 密钥:
   # GitHub → Settings → SSH and GPG keys → New SSH key
   ```

---

## 🎯 推送成功后

项目上传后,其他人可以通过以下方式使用:

```bash
# 克隆仓库
git clone https://github.com/你的用户名/datadealer.git
cd datadealer

# 安装依赖
npm install

# 创建 .env 文件 (复制模板)
cp .env.example .env

# 初始化数据库
npm run db:push

# 启动开发服务器
npm run dev
```

---

## 🔄 后续更新代码

当你修改代码后,使用以下命令同步到 GitHub:

```bash
# 查看修改的文件
git status

# 添加所有修改
git add .

# 提交修改
git commit -m "描述你的修改内容"

# 推送到 GitHub
git push
```

---

## 💡 小技巧

### 1. 设置 Git 用户信息 (首次使用)
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

### 2. 查看远程仓库
```bash
git remote -v
```

### 3. 查看提交历史
```bash
git log --oneline
```

### 4. 在 GitHub 仓库中添加 README 徽章 (可选)

在 README.md 顶部添加:
```markdown
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748)
```

---

## 📞 遇到问题?

### 问题1: `git push` 时提示权限被拒绝

**解决方案**: 使用 Personal Access Token (PAT)
1. GitHub → Settings → Developer settings → Personal access tokens → Generate new token
2. 选择权限: `repo` (全部勾选)
3. 复制生成的 token
4. 推送时使用 token 作为密码

### 问题2: 推送很慢或失败

**解决方案**: 
- 检查网络连接
- 尝试使用 SSH 方式
- 或使用国内镜像加速

### 问题3: 忘记添加某个文件到 .gitignore

```bash
# 从 Git 中移除但保留本地文件
git rm --cached 文件名

# 重新提交
git commit -m "更新 .gitignore"
git push
```

---

## ✅ 检查清单

在推送前,确认:
- [ ] 代码已在本地测试通过
- [ ] 敏感信息已从代码中移除
- [ ] .env 文件已在 .gitignore 中
- [ ] README.md 包含项目说明
- [ ] 提交信息清晰明确

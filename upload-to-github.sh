#!/bin/bash

# 高校数据上报系统 - GitHub 上传脚本
# 使用方法: bash upload-to-github.sh

echo "🚀 准备上传项目到 GitHub..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # 无颜色

# 步骤1: 检查 Git 配置
echo -e "${BLUE}步骤 1/4: 检查 Git 配置...${NC}"
if ! git config user.name > /dev/null 2>&1; then
    echo -e "${YELLOW}请输入你的 GitHub 用户名:${NC}"
    read github_username
    git config --global user.name "$github_username"
    echo -e "${GREEN}✓ 已设置用户名: $github_username${NC}"
fi

if ! git config user.email > /dev/null 2>&1; then
    echo -e "${YELLOW}请输入你的邮箱:${NC}"
    read github_email
    git config --global user.email "$github_email"
    echo -e "${GREEN}✓ 已设置邮箱: $github_email${NC}"
fi

current_user=$(git config user.name)
current_email=$(git config user.email)
echo -e "${GREEN}✓ Git 用户: $current_user <$current_email>${NC}"
echo ""

# 步骤2: 检查本地提交
echo -e "${BLUE}步骤 2/4: 检查本地提交状态...${NC}"
if [ -z "$(git log 2>/dev/null)" ]; then
    echo -e "${RED}✗ 还没有提交记录!${NC}"
    exit 1
fi
echo -e "${GREEN}✓ 本地提交已就绪${NC}"
echo ""

# 步骤3: 获取 GitHub 仓库地址
echo -e "${BLUE}步骤 3/4: 配置远程仓库...${NC}"
echo -e "${YELLOW}请先在 GitHub 创建新仓库,然后输入仓库地址:${NC}"
echo -e "${YELLOW}格式示例: https://github.com/用户名/datadealer.git${NC}"
echo -e "${YELLOW}或 SSH 格式: git@github.com:用户名/datadealer.git${NC}"
echo ""
read -p "GitHub 仓库地址: " repo_url

if [ -z "$repo_url" ]; then
    echo -e "${RED}✗ 仓库地址不能为空!${NC}"
    exit 1
fi

# 检查是否已有远程仓库
if git remote get-url origin > /dev/null 2>&1; then
    echo -e "${YELLOW}检测到已存在的远程仓库,正在更新...${NC}"
    git remote set-url origin "$repo_url"
else
    git remote add origin "$repo_url"
fi

echo -e "${GREEN}✓ 远程仓库已配置: $repo_url${NC}"
echo ""

# 步骤4: 推送到 GitHub
echo -e "${BLUE}步骤 4/4: 推送代码到 GitHub...${NC}"
echo -e "${YELLOW}正在推送,可能需要输入 GitHub 密码或 Token...${NC}"
echo ""

git branch -M main

if git push -u origin main; then
    echo ""
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${GREEN}🎉 成功上传到 GitHub!${NC}"
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo -e "${BLUE}📍 项目地址:${NC}"
    echo "$repo_url" | sed 's/\.git$//'
    echo ""
    echo -e "${BLUE}📝 后续更新代码使用:${NC}"
    echo "  git add ."
    echo "  git commit -m \"更新说明\""
    echo "  git push"
    echo ""
else
    echo ""
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${RED}✗ 推送失败!${NC}"
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo -e "${YELLOW}可能的原因:${NC}"
    echo "1. 仓库地址错误"
    echo "2. 没有权限 (需要配置 SSH 密钥或使用 Personal Access Token)"
    echo "3. 网络连接问题"
    echo ""
    echo -e "${YELLOW}解决方案:${NC}"
    echo "- 查看 GITHUB_GUIDE.md 获取详细帮助"
    echo "- 或使用: git push -u origin main --verbose 查看详细错误"
    echo ""
    exit 1
fi

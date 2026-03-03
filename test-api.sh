#!/bin/bash

# AI Daily Ideas API 测试脚本

BASE_URL="http://localhost:3000/api"

echo "🧪 AI Daily Ideas API 测试"
echo "================================"

# 1. Health Check
echo -e "\n1️⃣  Health Check..."
curl -s "$BASE_URL/../health" | jq .

# 2. Get All Ideas (should be empty initially)
echo -e "\n2️⃣  获取所有 Ideas..."
curl -s "$BASE_URL/ideas" | jq .

# 3. Get Ideas with Pagination
echo -e "\n3️⃣  获取 Ideas (分页：page=1, limit=5)..."
curl -s "$BASE_URL/ideas?page=1&limit=5" | jq .

echo -e "\n✅ API 测试完成!"
echo "注意：OAuth 登录测试需要在浏览器中进行"
echo "GitHub: $BASE_URL/auth/github"
echo "Google: $BASE_URL/auth/google"

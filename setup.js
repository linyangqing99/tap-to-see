#!/usr/bin/env node

const crypto = require('crypto')
const fs = require('fs')
const path = require('path')

console.log('🔧 Tap to See 快速配置\n')

const envPath = path.join(__dirname, '.env.local')
const envExamplePath = path.join(__dirname, '.env.example')

// 生成随机密钥
const secret = crypto.randomBytes(32).toString('base64')

if (!fs.existsSync(envPath)) {
  // 复制示例文件
  if (fs.existsSync(envExamplePath)) {
    let content = fs.readFileSync(envExamplePath, 'utf-8')
    content = content.replace('your_random_secret_here', secret)
    fs.writeFileSync(envPath, content)
    console.log('✅ 已创建 .env.local 文件')
  } else {
    // 创建新文件
    const content = `# Twitter API 配置
TWITTER_CLIENT_ID=your_client_id_here
TWITTER_CLIENT_SECRET=your_client_secret_here
TWITTER_BEARER_TOKEN=your_bearer_token_here

NEXTAUTH_URL=http://localhost:3003
NEXTAUTH_SECRET=${secret}
`
    fs.writeFileSync(envPath, content)
    console.log('✅ 已创建 .env.local 文件')
  }
} else {
  // 更新现有文件的 NEXTAUTH_SECRET
  let content = fs.readFileSync(envPath, 'utf-8')
  if (content.includes('your_random_secret_here')) {
    content = content.replace('your_random_secret_here', secret)
    fs.writeFileSync(envPath, content)
    console.log('✅ 已更新 NEXTAUTH_SECRET')
  } else {
    console.log('ℹ️  .env.local 已存在')
  }
}

console.log('\n📝 下一步：')
console.log('1. 访问 https://developer.twitter.com/en/portal/dashboard')
console.log('2. 创建应用并获取 API 密钥')
console.log('3. 编辑 .env.local 填入你的密钥')
console.log('4. 查看 TWITTER-SETUP-2026-02-11.md 获取详细说明\n')
console.log('💡 提示：不配置 Twitter API 也可以使用裁剪和下载功能\n')

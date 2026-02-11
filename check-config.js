#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

console.log('🔍 检查 Tap to See 配置...\n')

// 检查 .env.local 文件
const envPath = path.join(__dirname, '.env.local')
const envExists = fs.existsSync(envPath)

if (!envExists) {
  console.log('⚠️  未找到 .env.local 文件')
  console.log('   如需使用 Twitter 集成功能，请：')
  console.log('   1. 复制 .env.example 为 .env.local')
  console.log('   2. 填入你的 Twitter API 密钥')
  console.log('   3. 查看 TWITTER-SETUP-2026-02-11.md 获取详细说明\n')
  console.log('✅ 基础功能（裁剪和下载）可以正常使用\n')
  process.exit(0)
}

// 读取环境变量
const envContent = fs.readFileSync(envPath, 'utf-8')
const hasClientId = envContent.includes('TWITTER_CLIENT_ID=') && !envContent.includes('your_client_id_here')
const hasClientSecret = envContent.includes('TWITTER_CLIENT_SECRET=') && !envContent.includes('your_client_secret_here')
const hasBearerToken = envContent.includes('TWITTER_BEARER_TOKEN=') && !envContent.includes('your_bearer_token_here')
const hasNextAuthSecret = envContent.includes('NEXTAUTH_SECRET=') && !envContent.includes('your_random_secret_here')

console.log('📋 配置状态：\n')
console.log(`${hasClientId ? '✅' : '❌'} TWITTER_CLIENT_ID`)
console.log(`${hasClientSecret ? '✅' : '❌'} TWITTER_CLIENT_SECRET`)
console.log(`${hasBearerToken ? '✅' : '❌'} TWITTER_BEARER_TOKEN`)
console.log(`${hasNextAuthSecret ? '✅' : '❌'} NEXTAUTH_SECRET\n`)

if (hasClientId && hasClientSecret && hasBearerToken && hasNextAuthSecret) {
  console.log('🎉 Twitter API 配置完成！')
  console.log('   你可以使用完整的 Twitter 集成功能\n')
} else {
  console.log('⚠️  Twitter API 配置不完整')
  console.log('   查看 TWITTER-SETUP-2026-02-11.md 获取配置说明')
  console.log('   或继续使用基础功能（裁剪和下载）\n')
}

console.log('🚀 运行 npm run dev 启动应用')

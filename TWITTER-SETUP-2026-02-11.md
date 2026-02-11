# Twitter API 配置指南

## 步骤 1: 创建 Twitter 开发者账号

1. 访问 [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. 使用你的 Twitter 账号登录
3. 申请开发者访问权限（如果还没有）

## 步骤 2: 创建应用

1. 在 Developer Portal 中，点击 "Create Project"
2. 填写项目信息：
   - Project Name: `Tap to See`
   - Use Case: 选择适合的用例（如 "Making a bot"）
   - Project Description: 描述你的应用

3. 创建 App：
   - App Name: `tap-to-see-app`
   - App Environment: Development

## 步骤 3: 配置 OAuth 2.0

1. 在你的 App 设置中，找到 "User authentication settings"
2. 点击 "Set up"
3. 配置以下选项：
   - App permissions: 选择 "Read and write"
   - Type of App: 选择 "Web App"
   - Callback URI: `http://localhost:3003/api/auth/twitter/callback`
   - Website URL: `http://localhost:3003`

4. 保存设置

## 步骤 4: 获取密钥

在 "Keys and tokens" 标签页中，你会看到：

- **API Key** (也叫 Consumer Key)
- **API Secret** (也叫 Consumer Secret)
- **Client ID**
- **Client Secret**
- **Bearer Token**

## 步骤 5: 配置环境变量

1. 复制 `.env.example` 为 `.env.local`：
   ```bash
   cp .env.example .env.local
   ```

2. 填入你的密钥：
   ```env
   TWITTER_CLIENT_ID=你的_Client_ID
   TWITTER_CLIENT_SECRET=你的_Client_Secret
   TWITTER_BEARER_TOKEN=你的_Bearer_Token

   NEXTAUTH_URL=http://localhost:3003
   NEXTAUTH_SECRET=随机生成的密钥
   ```

3. 生成 `NEXTAUTH_SECRET`：
   ```bash
   openssl rand -base64 32
   ```

## 步骤 6: 重启服务器

```bash
npm run dev
```

## 使用说明

1. 访问 http://localhost:3003
2. 点击 "连接 Twitter" 按钮
3. 授权应用访问你的 Twitter 账号
4. 上传图片并裁剪
5. 点击 "发送到 Twitter" 上传图片

## 注意事项

- 免费的 Twitter API 有速率限制
- 确保回调 URL 与配置完全匹配
- 生产环境需要使用 HTTPS
- 不要将 `.env.local` 提交到 Git

## 故障排查

### 错误: "invalid_callback"
- 检查回调 URL 是否正确配置
- 确保端口号匹配（3003）

### 错误: "unauthorized"
- 检查 API 密钥是否正确
- 确认应用权限设置为 "Read and write"

### 错误: "rate_limit_exceeded"
- 等待一段时间后重试
- 考虑升级到付费 API 计划

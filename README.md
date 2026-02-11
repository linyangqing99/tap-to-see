# Tap to See

X (Twitter) 图片裁剪工具 - 制作引人入胜的"点击查看"效果

## 功能特性

- 📸 支持拖拽上传图片
- ✂️ 自定义裁剪张数（2-10张）
- 👀 实时预览裁剪效果
- 💾 一键下载所有裁剪图片
- 🐦 直接上传到 X (Twitter)
- 🔐 OAuth 2.0 安全认证
- 🎨 现代化的用户界面

## 什么是 Tap to See？

"Tap to See" 是 X (Twitter) 上的一种流行趋势，将一张完整的竖向图片裁剪成多个横向条状，按顺序发布。用户点击帖子后，可以滑动查看完整图片，这种方式能够：

- 增加用户互动
- 制造惊喜效果
- 提高帖子的参与度

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Twitter API（可选）

如果需要直接上传到 Twitter：

```bash
# 运行快速配置脚本
npm run setup

# 然后编辑 .env.local 填入你的 Twitter API 密钥
```

详细配置步骤请查看 [Twitter API 配置指南](./TWITTER-SETUP-2026-02-11.md)

**注意**：不配置也可以使用裁剪和下载功能。

### 3. 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3003](http://localhost:3003)

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 使用方法

### 基础使用（无需 Twitter 账号）

1. 上传或拖拽一张竖向图片
2. 选择裁剪张数（2-10张）
3. 点击"开始裁剪"
4. 预览裁剪结果
5. 点击"下载全部"保存图片
6. 手动上传到 X (Twitter)

### 高级使用（需要 Twitter API）

1. 点击"连接 Twitter"并授权
2. 上传并裁剪图片
3. 点击"发送到 Twitter"直接上传
4. 在 Twitter 上创建推文并使用已上传的图片

详细使用说明请查看 [使用指南](./USAGE-GUIDE-2026-02-11.md)

## 技术栈

- Next.js 15 (App Router + Turbopack)
- React 19
- TypeScript
- Tailwind CSS
- Sharp (图片处理)
- Twitter API v2 (OAuth 2.0)

## 部署

推荐使用 [Vercel](https://vercel.com) 部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

MIT

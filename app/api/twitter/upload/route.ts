import { NextRequest, NextResponse } from 'next/server'
import { TwitterApi } from 'twitter-api-v2'

export async function POST(request: NextRequest) {
  try {
    const accessToken = request.cookies.get('twitter_access_token')?.value

    if (!accessToken) {
      return NextResponse.json(
        { error: '未登录 Twitter' },
        { status: 401 }
      )
    }

    const { images } = await request.json()

    if (!images || !Array.isArray(images) || images.length === 0) {
      return NextResponse.json(
        { error: '缺少图片数据' },
        { status: 400 }
      )
    }

    // 创建 Twitter 客户端
    const client = new TwitterApi(accessToken)

    // 上传所有图片
    const mediaIds: string[] = []

    for (const imageData of images) {
      // 移除 data:image/xxx;base64, 前缀
      const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '')
      const buffer = Buffer.from(base64Data, 'base64')

      // 上传图片
      const mediaId = await client.v1.uploadMedia(buffer, {
        mimeType: 'image/png',
      })

      mediaIds.push(mediaId)
    }

    // 创建推文草稿（Twitter API v2 不直接支持草稿，我们创建一个带媒体的推文对象）
    // 注意：Twitter 实际上没有"草稿"API，这里我们返回 media IDs 供前端使用
    // 用户需要手动在 Twitter 上创建推文并使用这些媒体

    return NextResponse.json({
      success: true,
      mediaIds,
      message: '图片已上传到 Twitter，请在 Twitter 上创建推文',
    })
  } catch (error: any) {
    console.error('上传到 Twitter 错误:', error)
    return NextResponse.json(
      { error: error.message || '上传失败' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'

export async function POST(request: NextRequest) {
  try {
    const { image, sliceCount } = await request.json()

    if (!image || !sliceCount) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      )
    }

    // 将 base64 转换为 Buffer
    const imageBuffer = Buffer.from(image, 'base64')

    // 获取图片信息
    const metadata = await sharp(imageBuffer).metadata()
    const { width, height } = metadata

    if (!width || !height) {
      return NextResponse.json(
        { error: '无法读取图片尺寸' },
        { status: 400 }
      )
    }

    // 计算每个切片的高度
    const sliceHeight = Math.floor(height / sliceCount)

    // 裁剪图片
    const croppedImages: string[] = []

    for (let i = 0; i < sliceCount; i++) {
      const top = i * sliceHeight
      const extractHeight = i === sliceCount - 1
        ? height - top // 最后一张包含剩余部分
        : sliceHeight

      const croppedBuffer = await sharp(imageBuffer)
        .extract({
          left: 0,
          top,
          width,
          height: extractHeight,
        })
        .png()
        .toBuffer()

      const base64Image = `data:image/png;base64,${croppedBuffer.toString('base64')}`
      croppedImages.push(base64Image)
    }

    return NextResponse.json({ images: croppedImages })
  } catch (error) {
    console.error('裁剪错误:', error)
    return NextResponse.json(
      { error: '图片处理失败' },
      { status: 500 }
    )
  }
}

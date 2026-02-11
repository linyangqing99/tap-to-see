import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tap to See - X 图片裁剪工具',
  description: '专为 X (Twitter) 设计的 Tap to See 图片裁剪工具',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

'use client'

import { useState, useEffect } from 'react'
import ImageUploader from './components/ImageUploader'
import ImagePreview from './components/ImagePreview'

export default function Home() {
  const [image, setImage] = useState<string | null>(null)
  const [croppedImages, setCroppedImages] = useState<string[]>([])
  const [sliceCount, setSliceCount] = useState(4)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [twitterUser, setTwitterUser] = useState<any>(null)

  useEffect(() => {
    // 检查是否已登录 Twitter
    const userCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('twitter_user='))

    if (userCookie) {
      try {
        const userData = JSON.parse(decodeURIComponent(userCookie.split('=')[1]))
        setTwitterUser(userData)
      } catch (e) {
        console.error('解析用户数据失败:', e)
      }
    }
  }, [])

  const handleImageUpload = (imageData: string) => {
    setImage(imageData)
    setCroppedImages([])
  }

  const handleCrop = async () => {
    if (!image) return

    setIsProcessing(true)
    try {
      const response = await fetch('/api/crop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: image.split(',')[1], // 移除 data:image/xxx;base64, 前缀
          sliceCount,
        }),
      })

      if (!response.ok) throw new Error('裁剪失败')

      const data = await response.json()
      setCroppedImages(data.images)
    } catch (error) {
      console.error('裁剪错误:', error)
      alert('图片裁剪失败，请重试')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDownload = () => {
    croppedImages.forEach((img, index) => {
      const link = document.createElement('a')
      link.href = img
      link.download = `tap-to-see-${index + 1}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    })
  }

  const handleTwitterLogin = () => {
    window.location.href = '/api/auth/twitter'
  }

  const handleUploadToTwitter = async () => {
    if (!twitterUser) {
      alert('请先登录 Twitter')
      return
    }

    if (croppedImages.length === 0) {
      alert('请先裁剪图片')
      return
    }

    setIsUploading(true)
    try {
      const response = await fetch('/api/twitter/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: croppedImages,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || '上传失败')
      }

      const data = await response.json()
      alert('图片已上传到 Twitter！\n\n请前往 Twitter 创建推文，图片已准备好使用。')

      // 打开 Twitter 创建推文页面
      window.open('https://twitter.com/compose/tweet', '_blank')
    } catch (error: any) {
      console.error('上传到 Twitter 错误:', error)
      alert(`上传失败: ${error.message}`)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Tap to See
          </h1>
          <p className="text-xl text-gray-600">
            X (Twitter) 图片裁剪工具 - 制作引人入胜的"点击查看"效果
          </p>
        </div>

        {/* Twitter 登录状态 */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span className="text-gray-700 font-medium">
                {twitterUser ? `已登录: @${twitterUser.username}` : 'X (Twitter) 账号'}
              </span>
            </div>
            {!twitterUser ? (
              <button
                onClick={handleTwitterLogin}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
              >
                连接 Twitter
              </button>
            ) : (
              <span className="text-green-600 font-semibold">✓ 已连接</span>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              裁剪张数: {sliceCount}
            </label>
            <input
              type="range"
              min="2"
              max="10"
              value={sliceCount}
              onChange={(e) => setSliceCount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              disabled={isProcessing}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>2张</span>
              <span>10张</span>
            </div>
          </div>

          <ImageUploader onImageUpload={handleImageUpload} />

          {image && !croppedImages.length && (
            <div className="mt-6 text-center">
              <button
                onClick={handleCrop}
                disabled={isProcessing}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isProcessing ? '处理中...' : '开始裁剪'}
              </button>
            </div>
          )}
        </div>

        {croppedImages.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                裁剪结果
              </h2>
              <div className="flex gap-3">
                <button
                  onClick={handleDownload}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  下载全部
                </button>
                {twitterUser && (
                  <button
                    onClick={handleUploadToTwitter}
                    disabled={isUploading}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isUploading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                        </svg>
                        上传中...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                        发送到 Twitter
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
            <ImagePreview images={croppedImages} />
          </div>
        )}
      </div>
    </main>
  )
}

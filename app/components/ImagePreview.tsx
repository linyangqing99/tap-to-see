'use client'

interface ImagePreviewProps {
  images: string[]
}

export default function ImagePreview({ images }: ImagePreviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {images.map((img, index) => (
        <div key={index} className="relative group">
          <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={img}
              alt={`裁剪片段 ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-sm font-semibold">
            {index + 1}
          </div>
          <a
            href={img}
            download={`tap-to-see-${index + 1}.png`}
            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </a>
        </div>
      ))}
    </div>
  )
}

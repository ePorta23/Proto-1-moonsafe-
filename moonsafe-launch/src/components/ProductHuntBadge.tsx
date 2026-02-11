'use client'

import { FC } from 'react'

interface ProductHuntBadgeProps {
  postId?: string
  postSlug?: string
  theme?: 'light' | 'dark' | 'neutral'
  size?: 'small' | 'medium'
}

export const ProductHuntBadge: FC<ProductHuntBadgeProps> = ({ 
  postId = 'POST_ID', // Reemplazar con el ID real
  postSlug = 'moonsafe',
  theme = 'light',
  size = 'medium'
}) => {
  const width = size === 'small' ? 200 : 250
  const height = size === 'small' ? 43 : 54
  
  return (
    <a 
      href={`https://www.producthunt.com/posts/${postSlug}?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-${postSlug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block transition-transform hover:scale-105"
    >
      <img 
        src={`https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${postId}&theme=${theme}`}
        alt="MoonSafe - Trade memecoins safely | Product Hunt"
        style={{ width, height }}
        width={width}
        height={height}
      />
    </a>
  )
}

// Banner component para mostrar durante el launch
interface LaunchBannerProps {
  productHuntUrl?: string
  onClose?: () => void
}

export const LaunchBanner: FC<LaunchBannerProps> = ({ 
  productHuntUrl = 'https://www.producthunt.com/posts/moonsafe',
  onClose 
}) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-sm">
        <span className="animate-bounce-soft">🚀</span>
        <span className="font-medium">
          We're live on Product Hunt! Support us and get 1 month FREE
        </span>
        <a 
          href={productHuntUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-primary-600 px-4 py-1.5 rounded-full font-semibold hover:bg-primary-50 transition"
        >
          Upvote Now →
        </a>
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute right-4 text-white/80 hover:text-white"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

// Floating badge para esquina de la página
export const FloatingPHBadge: FC<{ postSlug?: string }> = ({ postSlug = 'moonsafe' }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 animate-float">
      <a 
        href={`https://www.producthunt.com/posts/${postSlug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-white shadow-lg rounded-full px-4 py-2 border border-gray-200 hover:shadow-xl transition-all hover:-translate-y-1"
      >
        <span className="text-2xl">🐱</span>
        <div className="text-left">
          <div className="text-xs text-gray-500">Live on</div>
          <div className="text-sm font-semibold text-gray-900">Product Hunt</div>
        </div>
      </a>
    </div>
  )
}

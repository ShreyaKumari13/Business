'use client'

import { useState } from 'react'
import Image from 'next/image'
import { User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  alt: string
  size?: number
  className?: string
  fallbackClassName?: string
}

export function Avatar({ 
  src, 
  alt, 
  size = 40, 
  className,
  fallbackClassName 
}: AvatarProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const handleImageError = () => {
    setImageError(true)
    setImageLoading(false)
  }

  const handleImageLoad = () => {
    setImageLoading(false)
  }

  if (!src || imageError) {
    return (
      <div 
        className={cn(
          "flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700",
          fallbackClassName,
          className
        )}
        style={{ width: size, height: size }}
      >
        <User 
          className="text-gray-500 dark:text-gray-400" 
          size={size * 0.6} 
        />
      </div>
    )
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {imageLoading && (
        <div 
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse",
            className
          )}
        >
          <User 
            className="text-gray-400" 
            size={size * 0.6} 
          />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={cn(
          "rounded-full object-cover",
          imageLoading && "opacity-0",
          className
        )}
        onError={handleImageError}
        onLoad={handleImageLoad}
        priority={size > 60} // Prioritize larger avatars
      />
    </div>
  )
}

import React, { useState } from 'react'

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  priority?: boolean;
}

export function ImageWithFallback({ priority = false, ...props }: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, srcSet, sizes, ...rest } = props

  // Performance attributes
  const performanceAttrs = {
    ...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const }),
  }

  // Helper to get optimized image path — only applicable for local/relative paths
  const getOptimizedPath = (imageSrc: string | undefined) => {
    if (!imageSrc) return null;
    // External URLs (http/https) have no local optimized counterpart
    if (imageSrc.startsWith('http://') || imageSrc.startsWith('https://') || imageSrc.startsWith('//')) return null;
    const lastDot = imageSrc.lastIndexOf('.');
    if (lastDot === -1) return null;
    const basePath = imageSrc.substring(0, lastDot);
    return basePath;
  };

  const optimizedBase = getOptimizedPath(src);

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img 
          src={ERROR_IMG_SRC} 
          alt="Error loading image" 
          {...rest} 
          data-original-url={src}
          loading="lazy"
        />
      </div>
    </div>
  ) : optimizedBase ? (
    <picture>
      <source srcSet={`${optimizedBase}.avif`} type="image/avif" />
      <source srcSet={`${optimizedBase}.webp`} type="image/webp" />
      <img 
        src={src} 
        alt={alt} 
        className={className} 
        style={style}
        srcSet={srcSet}
        sizes={sizes}
        {...rest}
        {...performanceAttrs}
        onError={handleError}
        decoding="async"
      />
    </picture>
  ) : (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      style={style} 
      srcSet={srcSet}
      sizes={sizes}
      {...rest}
      {...performanceAttrs}
      onError={handleError}
      decoding="async"
    />
  )
}



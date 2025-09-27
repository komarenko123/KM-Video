// src/components/ui/smart-image.tsx
import React from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  webpSrc?: string;
  avifSrc?: string;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  fetchpriority?: "high" | "low" | "auto";
}

export default function SmartImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  webpSrc,
  avifSrc,
  fallbackSrc,
  width,
  height,
  fetchpriority = "auto"
}: SmartImageProps) {
  // Если есть webp или avif версии, используем picture
  if (webpSrc || avifSrc) {
    return (
      <picture>
        {avifSrc && (
          <source
            srcSet={avifSrc}
            type="image/avif"
            sizes={sizes}
          />
        )}
        {webpSrc && (
          <source
            srcSet={webpSrc}
            type="image/webp"
            sizes={sizes}
          />
        )}
        <img
          src={fallbackSrc || src}
          alt={alt}
          className={className}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          width={width}
          height={height}
          fetchpriority={fetchpriority}
          style={priority ? { contentVisibility: "auto" } : undefined}
        />
      </picture>
    );
  }

  // Обычное изображение
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      width={width}
      height={height}
      fetchpriority={fetchpriority}
      style={priority ? { contentVisibility: "auto" } : undefined}
    />
  );
}


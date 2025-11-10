import React, { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  fallbackComponent?: React.ReactNode;
  onLoad?: () => void;
  onError?: (error: React.SyntheticEvent<HTMLImageElement, Event>) => void;
  style?: React.CSSProperties;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackSrc,
  fallbackComponent,
  onLoad,
  onError,
  ...props
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = (error: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (!hasError) {
      if (fallbackSrc && imgSrc !== fallbackSrc) {
        setImgSrc(fallbackSrc);
      } else {
        setHasError(true);
      }
    }
    onError?.(error);
  };

  const handleLoad = () => {
    setHasError(false);
    onLoad?.();
  };

  // Reset state when src changes
  React.useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  if (hasError && fallbackComponent) {
    return <>{fallbackComponent}</>;
  }

  if (hasError) {
    // Default fallback component
    return (
      <div
        className={`flex items-center justify-center bg-muted text-muted-foreground ${className}`}
        {...props}
      >
        <span className="text-2xl font-semibold">{alt.charAt(0).toUpperCase()}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onLoad={handleLoad}
      onError={handleError}
      {...props}
    />
  );
}
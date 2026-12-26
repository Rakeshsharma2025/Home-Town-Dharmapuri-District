import { useEffect, useState } from 'react';

interface SmartImageProps {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({
  src,
  fallback,
  alt,
  className = '',
  loading = 'lazy',
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback);
          setLoaded(true);
        }
      }}
      className={`${className} transition-opacity duration-500 ${
        loaded ? 'opacity-100' : 'opacity-60'
      }`}
    />
  );
}

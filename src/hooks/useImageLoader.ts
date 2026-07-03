import { useState, useEffect } from 'react';

export function useImageLoader(src: string) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoading(false);
    img.onerror = () => setError('Failed to load image');
  }, [src]);

  return { loading, error };
}
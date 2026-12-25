import React, { useEffect, useState } from 'react';
import type { SkinEntry } from '../types/launcher';

export const SkinHeadThumb: React.FC<{
  skin?: SkinEntry | null;
  fallbackColor?: string;
  fallbackLabel?: string;
}> = ({ skin, fallbackColor = '#1e293b', fallbackLabel = '?' }) => {
  const [headUrl, setHeadUrl] = useState<string | null>(null);
  const src = skin?.customDataUrl || skin?.skinUrl || '';

  useEffect(() => {
    if (!src) {
      setHeadUrl(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const c = document.createElement('canvas');
        c.width = 8;
        c.height = 8;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 8, 8, 8, 8, 0, 0, 8, 8);
        ctx.drawImage(img, 40, 8, 8, 8, 0, 0, 8, 8);
        setHeadUrl(c.toDataURL('image/png'));
      } catch {
        setHeadUrl(null);
      }
    };
    img.onerror = () => {
      if (!cancelled) setHeadUrl(null);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (headUrl) {
    return (
      <img
        src={headUrl}
        alt={skin?.name || fallbackLabel}
        className="w-full h-full object-cover [image-rendering:pixelated]"
      />
    );
  }
  return (
    <div
      className="w-full h-full flex items-center justify-center text-xs font-bold text-white"
      style={{ background: skin?.primaryColor || fallbackColor }}
    >
      {(skin?.name || fallbackLabel).slice(0, 2).toUpperCase()}
    </div>
  );
};

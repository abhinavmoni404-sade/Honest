import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141416] via-[#1B1B1F] to-[#0B0B0C] text-[#C8A46B]/80 border border-[#C8A46B]/20 p-6 text-center ${containerClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-3 opacity-70" strokeWidth={1.25} />
        <p className="font-serif text-lg tracking-wide text-[#F5F2EB]">
          {fallbackLabel || 'Honest Hotel N Resort'}
        </p>
        <p className="text-xs text-[#DDD7CB]/70 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};

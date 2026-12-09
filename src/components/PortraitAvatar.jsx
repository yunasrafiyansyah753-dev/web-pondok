import { useState } from 'react';

function getInitials(name) {
  const cleaned = name
    .replace(/^(Al-Ustadzah|Al-Ustadz|Ustadzah|Ustadz|Drs\.|Dr\.|KH\.|H\.|Hj\.|Nyai|Alm\.|Engkong)\s+/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DE';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function PortraitAvatar({ src, alt, sizeClass = 'w-32 h-32' }) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full border-[3px] border-amber-300/90 bg-gradient-to-br from-emerald-700 to-emerald-950 flex items-center justify-center shadow-lg ring-4 ring-amber-400/20`}
      >
        <span className="font-serif text-2xl sm:text-3xl font-bold text-amber-200 tracking-wider">
          {getInitials(alt)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setImgError(true)}
      className={`${sizeClass} rounded-full border-[3px] border-amber-300/90 object-cover object-top shadow-lg ring-4 ring-amber-400/20 group-hover:scale-105 transition duration-500`}
    />
  );
}

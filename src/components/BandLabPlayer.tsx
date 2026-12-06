import React, { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { ARTIST } from '../data/artistData';

interface BandLabPlayerProps {
  id: string;
  title: string;
  plays?: number;
  duration?: string;
  coverUrl?: string;
  compact?: boolean;
  highlight?: boolean;
}

export const BandLabPlayer: React.FC<BandLabPlayerProps> = ({
  id,
  title,
  plays,
  duration,
  coverUrl = ARTIST.profilePhoto,
  compact = false,
  highlight = false,
}) => {
  const [imgSrc, setImgSrc] = useState(coverUrl);

  const handleImgError = () => {
    if (imgSrc !== ARTIST.profilePhoto) {
      setImgSrc(ARTIST.profilePhoto);
    }
  };

  const embedUrl = `https://www.bandlab.com/embed/?id=${encodeURIComponent(id)}`;

  return (
    <div
      className={`group relative overflow-hidden transition-all duration-300 ${
        highlight
          ? 'bg-[#261E17] border border-[#D9A441]/40 shadow-xl shadow-black/40 p-4 md:p-6'
          : compact
          ? 'bg-[#1F1914] border border-[#3A3026] hover:border-[#D9A441]/40 p-3'
          : 'bg-[#221A14] border border-[#3A3026] hover:border-[#D9A441]/30 p-4'
      }`}
    >
      {/* Header Info */}
      <div className="flex items-center gap-3.5 mb-3">
        {/* Cover Tile */}
        <div className="relative shrink-0 w-12 h-12 md:w-14 md:h-14 overflow-hidden border border-[#3A3026] bg-[#171310]">
          <img
            src={imgSrc}
            alt={title}
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
        </div>

        {/* Title and metadata */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4
              className="text-[#F5EEDD] font-medium text-sm md:text-base truncate group-hover:text-[#D9A441] transition-colors"
              title={title}
            >
              {title}
            </h4>
            <a
              href={ARTIST.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[#BDB4A4] hover:text-[#D9A441] text-xs flex items-center gap-1 transition-colors"
              title="Open on BandLab"
            >
              <span className="hidden sm:inline">BandLab</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-2 mt-1 text-xs text-[#BDB4A4]">
            {plays !== undefined && (
              <span className="tabular-nums">
                {plays.toLocaleString()} plays
              </span>
            )}
            {plays !== undefined && duration && <span aria-hidden="true">·</span>}
            {duration && <span className="tabular-nums">{duration}</span>}
          </div>
        </div>
      </div>

      {/* Real Inline BandLab Embed (present in DOM on page load) */}
      <div className="relative w-full overflow-hidden rounded bg-[#171310] border border-[#342A20]">
        <iframe
          src={embedUrl}
          title={`BandLab player for ${title}`}
          width="100%"
          height="80"
          frameBorder="0"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-[80px] block border-0"
        />
      </div>
    </div>
  );
};

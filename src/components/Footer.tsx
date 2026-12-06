import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTIST } from '../data/artistData';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#140F0D] border-t border-[#3A3026] text-[#BDB4A4] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2C241C]">
          {/* Brand & Editorial Identity */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-serif text-3xl font-bold tracking-[0.15em] text-[#F5EEDD]">
              JADAVINE
            </h3>
            <p className="text-sm font-serif italic text-[#D9A441] text-lg">
              &ldquo;{ARTIST.tagline}&rdquo;
            </p>
            <p className="text-sm text-[#A0988A] leading-relaxed max-w-sm">
              R&amp;B &amp; Soul, Hip Hop, and Southern lyricism rooted in {ARTIST.location}.
              Official music streaming and discography archive.
            </p>
            <div className="pt-2 text-xs text-[#8A8275] space-y-1">
              <p>BandLab: <span className="text-[#F5EEDD] font-mono">{ARTIST.bandlabHandle}</span></p>
              <p>Location: <span className="text-[#F5EEDD]">{ARTIST.location}</span></p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#F5EEDD]">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-[#D9A441] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('music')}
                  className="hover:text-[#D9A441] transition-colors cursor-pointer"
                >
                  Discography &amp; Players
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-[#D9A441] transition-colors cursor-pointer"
                >
                  About &amp; Roots
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('connect')}
                  className="hover:text-[#D9A441] transition-colors cursor-pointer"
                >
                  Connect &amp; Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Official Channels ONLY (BandLab + YouTube) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#F5EEDD]">
              Verified Channels
            </h4>
            <div className="space-y-3">
              <a
                href={ARTIST.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-[#1C1611] border border-[#342A20] hover:border-[#D9A441]/50 text-sm transition-colors group"
              >
                <div>
                  <div className="text-[#F5EEDD] font-medium group-hover:text-[#D9A441] transition-colors">
                    BandLab
                  </div>
                  <div className="text-xs text-[#8A8275]">{ARTIST.bandlabHandle}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#BDB4A4] group-hover:text-[#D9A441] transition-colors" />
              </a>

              <a
                href={ARTIST.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-[#1C1611] border border-[#342A20] hover:border-[#D9A441]/50 text-sm transition-colors group"
              >
                <div>
                  <div className="text-[#F5EEDD] font-medium group-hover:text-[#D9A441] transition-colors">
                    YouTube
                  </div>
                  <div className="text-xs text-[#8A8275]">{ARTIST.youtubeHandle}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#BDB4A4] group-hover:text-[#D9A441] transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8275]">
          <p>© {new Date().getFullYear()} Jadavine. All music rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Knoxville, Tennessee</span>
            <span aria-hidden="true">·</span>
            <span>Vol For Life</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

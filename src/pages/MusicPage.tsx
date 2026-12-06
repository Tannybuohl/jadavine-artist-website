import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Disc3, Search, ArrowUpRight, Flame, ExternalLink } from 'lucide-react';
import { ARTIST, TOP_TRACKS, ALBUMS } from '../data/artistData';
import { BandLabPlayer } from '../components/BandLabPlayer';
import {
  SplitHeading,
  MarqueeStrip,
  isReducedMotion,
} from '../components/animations';

export const MusicPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'top' | string>('all');
  const pageContainerRef = useRef<HTMLDivElement>(null);

  const filteredTopTracks = TOP_TRACKS.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAlbums = ALBUMS.map((album) => ({
    ...album,
    tracks: album.tracks.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((album) =>
    activeFilter === 'all'
      ? album.tracks.length > 0 || album.title.toLowerCase().includes(searchQuery.toLowerCase())
      : activeFilter === album.id
  );

  const musicMarqueeItems = [
    'Knoxville City Boy (13 Tracks)',
    'Love the Ladies (8 Tracks)',
    'World Wide (21 Tracks)',
    'Good $ Bad Intentions (9 Tracks)',
    'Blessed & Cursed Mixtape Vol 2 (23 Tracks)',
    'Blessed &Cursed (19 Tracks)',
    'I want you on my side (2,755 Plays)',
    'Bet (2,680 Plays)',
    'In my zone (2,451 Plays)',
    'Vol For Life (2,111 Plays)',
  ];

  useEffect(() => {
    if (isReducedMotion() || !pageContainerRef.current) return;

    try {
      const sections = pageContainerRef.current.querySelectorAll('.music-section-reveal');
      sections.forEach((sec) => {
        const revealItems = sec.querySelectorAll('[data-reveal-item]');
        if (revealItems.length > 0) {
          gsap.from(revealItems, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              once: true,
            },
          });
        }
      });
    } catch (err) {
      console.warn('MusicPage animation error:', err);
    }
  }, [activeFilter, searchQuery]);

  return (
    <div ref={pageContainerRef} className="space-y-16 sm:space-y-24 pb-24">
      {/* Page Header */}
      <section className="relative border-b border-[#3A3026] pt-8 md:pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
            Official Discography
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SplitHeading
                text="Music Archive"
                as="h1"
                className="font-serif text-4xl sm:text-6xl font-black text-[#F5EEDD] tracking-tight"
              />
              <p className="text-[#BDB4A4] text-base sm:text-lg mt-3 max-w-2xl font-light">
                Complete release catalogue, top streamed tracks, and six complete studio collections.
                Every track features an authentic inline BandLab player.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={ARTIST.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D9A441] text-[#171310] font-semibold text-xs tracking-wider uppercase hover:bg-[#E5B355] transition-colors shadow-lg shadow-[#D9A441]/10 hover:-translate-y-0.5"
              >
                <span>Full BandLab (145 Songs)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Search & Jump Filter Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0988A]" />
              <input
                type="text"
                placeholder="Search across all 15 top tracks and 6 albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#1F1914] border border-[#3A3026] text-[#F5EEDD] placeholder-[#7A7265] text-sm focus:outline-none focus:border-[#D9A441] transition-colors"
              />
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeFilter === 'all'
                    ? 'bg-[#D9A441] text-[#171310]'
                    : 'bg-[#1F1914] text-[#BDB4A4] hover:text-[#F5EEDD] border border-[#3A3026]'
                }`}
              >
                All Releases
              </button>
              <button
                onClick={() => setActiveFilter('top')}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeFilter === 'top'
                    ? 'bg-[#D9A441] text-[#171310]'
                    : 'bg-[#1F1914] text-[#BDB4A4] hover:text-[#F5EEDD] border border-[#3A3026]'
                }`}
              >
                Top Tracks Only
              </button>
              {ALBUMS.map((alb) => (
                <button
                  key={alb.id}
                  onClick={() => setActiveFilter(alb.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    activeFilter === alb.id
                      ? 'bg-[#D9A441] text-[#171310]'
                      : 'bg-[#1F1914] text-[#BDB4A4] hover:text-[#F5EEDD] border border-[#3A3026]'
                  }`}
                >
                  {alb.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTINUOUS SMOOTH MARQUEE STRIP */}
      <MarqueeStrip items={musicMarqueeItems} speed="38s" />

      {/* TOP TRACKS SECTION (ALL 15 TRACKS) */}
      {(activeFilter === 'all' || activeFilter === 'top') && (
        <section
          id="top-tracks"
          className="music-section-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
        >
          <div
            data-reveal-item
            className="flex items-center justify-between pb-4 border-b border-[#3A3026]"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#D9A441]/10 text-[#D9A441]">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <SplitHeading
                  text="Top Tracks (All 15)"
                  as="h2"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EEDD]"
                />
                <p className="text-xs text-[#A0988A] mt-0.5">
                  Ordered by verified BandLab play counts
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-[#D9A441]">
              {filteredTopTracks.length} of 15
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTopTracks.map((track, idx) => (
              <div key={track.id} data-reveal-item className="relative">
                <div className="absolute top-2.5 right-2.5 z-10 text-[10px] font-mono text-[#A0988A] bg-[#171310]/80 px-1.5 py-0.5 border border-[#3A3026]">
                  #{idx + 1}
                </div>
                <BandLabPlayer
                  id={track.id}
                  title={track.title}
                  plays={track.plays}
                  duration={track.duration}
                  coverUrl={track.coverUrl}
                  compact
                />
              </div>
            ))}
          </div>

          {filteredTopTracks.length === 0 && (
            <div className="p-8 text-center border border-[#3A3026] text-[#A0988A] text-sm">
              No top tracks found matching &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </section>
      )}

      {/* ALL 6 RELEASES IN ORDER */}
      {activeFilter !== 'top' && (
        <div className="space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredAlbums.map((album, albumIdx) => (
            <section
              key={album.id}
              id={album.id}
              className="music-section-reveal border border-[#3A3026] bg-[#1E1813] p-6 sm:p-8 lg:p-10 space-y-8 card-hover-effect"
            >
              {/* Release Header Banner */}
              <div
                data-reveal-item
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-[#3A3026] pb-8"
              >
                {/* Album Cover */}
                <div className="md:col-span-3 sm:max-w-[200px]">
                  <div className="relative aspect-square border-2 border-[#3A3026] overflow-hidden bg-[#171310] group">
                    <img
                      src={album.coverUrl}
                      alt={album.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Album Metadata */}
                <div className="md:col-span-9 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D9A441]">
                    <span>Release 0{albumIdx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{album.releaseDate}</span>
                  </div>

                  {/* Word-by-word reveal on album title */}
                  <SplitHeading
                    text={album.title}
                    as="h3"
                    className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
                  />

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#BDB4A4]">
                    <span className="font-mono text-[#D9A441] font-medium">
                      {album.trackCount} Tracks
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {album.tracks.reduce((acc, t) => acc + t.plays, 0).toLocaleString()} Album Plays
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Original BandLab Album</span>
                  </div>
                </div>
              </div>

              {/* Album Track List (EVERY track with cover + inline embed) */}
              <div className="space-y-4">
                <div
                  data-reveal-item
                  className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#A0988A] px-1"
                >
                  <span>Tracklist ({album.tracks.length} Songs)</span>
                  <span>Inline BandLab Player</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {album.tracks.map((track, trackIdx) => (
                    <div key={track.id} data-reveal-item className="relative">
                      <div className="absolute top-2.5 right-2.5 z-10 text-[10px] font-mono text-[#A0988A] bg-[#171310]/80 px-1.5 py-0.5 border border-[#3A3026]">
                        {trackIdx + 1 < 10 ? `0${trackIdx + 1}` : trackIdx + 1}
                      </div>
                      <BandLabPlayer
                        id={track.id}
                        title={track.title}
                        plays={track.plays}
                        duration={track.duration}
                        coverUrl={album.coverUrl}
                        compact
                      />
                    </div>
                  ))}
                </div>

                {album.tracks.length === 0 && (
                  <div className="p-6 text-center text-sm text-[#A0988A]">
                    No tracks in &ldquo;{album.title}&rdquo; match your search.
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* FULL-CATALOGUE SECTION LINKING OUT */}
      <section className="music-section-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-item
          className="bg-[#171310] border-2 border-[#D9A441]/30 p-8 sm:p-12 text-center space-y-6 card-hover-effect"
        >
          <div className="inline-flex p-3 bg-[#D9A441]/10 text-[#D9A441]">
            <Disc3 className="w-8 h-8 animate-spin-slow" />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <SplitHeading
              text="Full Archive: 145 Songs on BandLab"
              as="h3"
              className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
            />
            <p className="text-sm sm:text-base text-[#BDB4A4] leading-relaxed">
              Jadavine regularly uploads raw recordings, alternate mixes, and spontaneous studio freestyle revisions.
              Explore all 145 catalogued songs, connect directly, and follow new updates on BandLab.
            </p>
          </div>

          <div className="pt-2">
            <a
              href={ARTIST.bandlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D9A441] text-[#171310] font-bold text-xs tracking-widest uppercase hover:bg-[#E5B355] transition-colors shadow-lg shadow-[#D9A441]/10 hover:-translate-y-0.5"
            >
              <span>Explore All 145 Songs on BandLab</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="text-xs text-[#8A8275] pt-2">
            75 songs released in 2026 · Knoxville, TN, USA
          </div>
        </div>
      </section>
    </div>
  );
};

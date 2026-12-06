import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Music, Disc3, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { ARTIST, FEATURED_TRACK, TOP_TRACKS, ALBUMS } from '../data/artistData';
import { BandLabPlayer } from '../components/BandLabPlayer';
import {
  SplitHeading,
  ScrambleText,
  CountUpStat,
  HeroParticles,
  MarqueeStrip,
  isReducedMotion,
} from '../components/animations';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageContainerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const albumStoryRef = useRef<HTMLDivElement>(null);
  const topTracksRef = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);
  const platformsRef = useRef<HTMLDivElement>(null);

  // Marquee list of official tracks & albums
  const marqueeItems = [
    'I want you on my side',
    'Knoxville City Boy',
    'Vol For Life',
    'Bet',
    'Love the Ladies',
    'In my zone',
    'World Wide',
    'Bonified',
    'Good $ Bad Intentions',
    'Blessed & Cursed Vol 2',
    'Blessed &Cursed',
    'Damn',
  ];

  useEffect(() => {
    if (isReducedMotion()) return;

    try {
      // 1. Hero Parallax: profile photo moves slower than hero text
      if (heroRef.current && heroImageContainerRef.current) {
        gsap.to(heroImageContainerRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      }

      // 2. ScrollTrigger reveals on every section with staggered children (~0.08s, power3.out, once)
      const sections = [
        { ref: featuredRef, selector: '[data-reveal-child]' },
        { ref: albumStoryRef, selector: '[data-reveal-child]' },
        { ref: topTracksRef, selector: '[data-reveal-child]' },
        { ref: quotesRef, selector: '[data-reveal-child]' },
        { ref: platformsRef, selector: '[data-reveal-child]' },
      ];

      sections.forEach(({ ref, selector }) => {
        if (!ref.current) return;
        const children = ref.current.querySelectorAll(selector);
        if (children.length > 0) {
          gsap.from(children, {
            y: 32,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              once: true,
            },
          });
        }
      });
    } catch (err) {
      console.warn('HomePage animation error:', err);
    }
  }, []);

  const knoxvilleAlbum = ALBUMS.find((a) => a.id === 'knoxville-city-boy') || ALBUMS[0];
  const homeTopTracks = TOP_TRACKS.slice(0, 8);

  return (
    <div className="space-y-20 md:space-y-32 pb-20">
      {/* SECTION 1: HERO */}
      <section
        ref={heroRef}
        className="relative pt-8 md:pt-16 border-b border-[#3A3026] pb-16 overflow-hidden"
      >
        {/* Subtle gold particle canvas dust effect in the hero only */}
        <HeroParticles />

        {/* Subtle background golden aura */}
        <div
          className="pointer-events-none absolute -top-40 right-1/4 w-[500px] h-[500px] rounded-full bg-[#D9A441]/5 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Typography & Intent */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#D9A441]">
                <span>{ARTIST.location}</span>
                <span aria-hidden="true" className="text-[#3A3026]">|</span>
                <span className="font-mono lowercase text-[#F5EEDD]">{ARTIST.bandlabHandle}</span>
              </div>

              <div className="space-y-3">
                {/* Artist Name with Scramble / Letter-Roll Effect */}
                <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#F5EEDD] leading-[0.95]">
                  <ScrambleText text="JADAVINE" duration={1.2} />
                </h1>

                {/* Hero subtitle with Word-by-Word Split-Text Reveal */}
                <div className="font-serif italic text-2xl sm:text-3xl text-[#D9A441] tracking-wide">
                  &ldquo;<SplitHeading text={ARTIST.tagline} as="span" rotate={2.5} />&rdquo;
                </div>
              </div>

              <p className="text-[#BDB4A4] text-base sm:text-lg leading-relaxed max-w-xl font-light">
                Authentic Southern soul, R&amp;B, hip hop, and street storytelling from Knoxville, Tennessee.
                Independent sound crafted with genuine grit and melody.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('music')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D9A441] text-[#171310] font-semibold text-xs tracking-wider uppercase hover:bg-[#E5B355] transition-all cursor-pointer shadow-lg shadow-[#D9A441]/15 hover:-translate-y-0.5"
                >
                  <Music className="w-4 h-4" />
                  <span>Listen to Discography</span>
                </button>

                <a
                  href={ARTIST.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#231C16] border border-[#3A3026] text-[#F5EEDD] hover:border-[#D9A441]/60 hover:text-[#D9A441] font-semibold text-xs tracking-wider uppercase transition-all hover:-translate-y-0.5"
                >
                  <span>BandLab Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Real BandLab Profile Photo with Parallax Scrub */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                ref={heroImageContainerRef}
                className="relative w-full max-w-md aspect-[4/5] bg-[#1E1813] border-2 border-[#3A3026] p-2.5 shadow-2xl shadow-black/60 group card-hover-effect"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#171310]">
                  <img
                    src={ARTIST.profilePhoto}
                    alt="Jadavine official portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-transparent opacity-60" />
                  
                  {/* Photo caption badge inside */}
                  <div className="absolute bottom-4 left-4 right-4 text-xs text-[#F5EEDD]/90 flex items-center justify-between border-t border-[#F5EEDD]/20 pt-2 font-mono">
                    <span>Knoxville Artist</span>
                    <span>{ARTIST.bandlabHandle}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Stats Strip below Hero Split with Count-Up Animations */}
          <div className="mt-16 pt-8 border-t border-[#3A3026] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <CountUpStat
                value={1314}
                className="font-serif text-3xl sm:text-4xl font-bold text-[#D9A441]"
              />
              <div className="text-xs uppercase tracking-wider text-[#A0988A]">BandLab Followers</div>
            </div>

            <div className="space-y-1">
              <CountUpStat
                value={23861}
                className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
              />
              <div className="text-xs uppercase tracking-wider text-[#A0988A]">Verified Plays</div>
            </div>

            <div className="space-y-1">
              <CountUpStat
                value={145}
                className="font-serif text-3xl sm:text-4xl font-bold text-[#D9A441]"
              />
              <div className="text-xs uppercase tracking-wider text-[#A0988A]">Total Tracks</div>
            </div>

            <div className="space-y-1">
              <CountUpStat
                value={75}
                className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
              />
              <div className="text-xs uppercase tracking-wider text-[#A0988A]">Released in 2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTINUOUS MARQUEE STRIP */}
      <MarqueeStrip items={marqueeItems} speed="32s" />

      {/* SECTION 2: FEATURED #1 TRACK SPOTLIGHT */}
      <section ref={featuredRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-child
          className="relative bg-gradient-to-br from-[#261E17] via-[#1E1813] to-[#171310] border border-[#D9A441]/40 p-6 sm:p-10 lg:p-12 shadow-2xl card-hover-effect"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D9A441]/10 rounded-bl-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
                <span className="w-2 h-2 bg-[#D9A441]" />
                <span>#1 Most Streamed Track</span>
              </div>

              {/* Scramble text on featured track title */}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EEDD] leading-tight">
                <ScrambleText text={FEATURED_TRACK.title} duration={1.1} triggerOnScroll />
              </h2>

              <div className="flex items-center gap-3 text-sm text-[#BDB4A4]">
                <span className="text-[#D9A441] font-semibold tabular-nums">
                  {FEATURED_TRACK.plays.toLocaleString()} plays
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{FEATURED_TRACK.duration}</span>
                <span aria-hidden="true">·</span>
                <span>Lead Spotlight</span>
              </div>

              <p className="text-sm text-[#BDB4A4] leading-relaxed">
                Jadavine&apos;s marquee melodic anthem, combining an indelible hook, slow-burning drums, and heartfelt devotion.
              </p>

              <div className="pt-2">
                <a
                  href={ARTIST.bandlabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D9A441] hover:text-[#E5B355] font-semibold transition-colors"
                >
                  <span>Open on BandLab</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Embed & Cover Card */}
            <div className="lg:col-span-7">
              <div className="bg-[#171310] border border-[#3A3026] p-4 sm:p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 border border-[#3A3026] overflow-hidden bg-[#1E1813]">
                    <img
                      src={FEATURED_TRACK.coverUrl}
                      alt={FEATURED_TRACK.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F5EEDD]">
                      {FEATURED_TRACK.title}
                    </h3>
                    <p className="text-xs text-[#BDB4A4] mt-1">
                      BandLab Revision · {FEATURED_TRACK.duration} · {FEATURED_TRACK.plays.toLocaleString()} Plays
                    </p>
                  </div>
                </div>

                {/* Real Inline BandLab Embed (in DOM on page load) */}
                <div className="overflow-hidden rounded border border-[#3A3026] bg-[#140F0D]">
                  <iframe
                    src={`https://www.bandlab.com/embed/?id=${FEATURED_TRACK.id}`}
                    title="Featured Track Player"
                    width="100%"
                    height="80"
                    frameBorder="0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-[80px] block border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 'KNOXVILLE CITY BOY' ALBUM LEAD STORY */}
      <section ref={albumStoryRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-child
          className="border border-[#3A3026] bg-[#1E1813] p-8 lg:p-12 card-hover-effect"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Album Cover Art */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square max-w-md mx-auto overflow-hidden border-2 border-[#3A3026] shadow-xl group">
                <img
                  src={knoxvilleAlbum.coverUrl}
                  alt={knoxvilleAlbum.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>

            {/* Album Story Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
                Lead Album Release
              </div>

              {/* Split Heading for Album Title */}
              <SplitHeading
                text={knoxvilleAlbum.title}
                as="h2"
                className="font-serif text-3xl sm:text-5xl font-bold text-[#F5EEDD]"
              />

              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#BDB4A4]">
                <span>{knoxvilleAlbum.trackCount} Tracks</span>
                <span aria-hidden="true">·</span>
                <span>Released {knoxvilleAlbum.releaseDate}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D9A441]">Full LP</span>
              </div>

              <p className="text-sm sm:text-base text-[#BDB4A4] leading-relaxed">
                A seminal 13-track body of work encapsulating East Tennessee life, soulful honesty, and Southern rap heritage.
                Featuring standout cuts like &ldquo;Let&apos;s bust this move&rdquo; (1,161 plays) and &ldquo;Sunshine&rdquo; (739 plays).
              </p>

              {/* Sample Track from Album with real inline player */}
              <div className="pt-2">
                <div className="text-xs text-[#A0988A] uppercase tracking-wider mb-2">Album Standout Preview</div>
                <BandLabPlayer
                  id={knoxvilleAlbum.tracks[0].id}
                  title={knoxvilleAlbum.tracks[0].title}
                  plays={knoxvilleAlbum.tracks[0].plays}
                  duration={knoxvilleAlbum.tracks[0].duration}
                  coverUrl={knoxvilleAlbum.coverUrl}
                  compact
                />
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onNavigate('music')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#D9A441] text-[#171310] font-semibold text-xs tracking-wider uppercase hover:bg-[#E5B355] transition-colors cursor-pointer"
                >
                  <Disc3 className="w-4 h-4" />
                  <span>View All 13 Tracks in Music</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TOP TRACKS (TOP 8) */}
      <section ref={topTracksRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div
          data-reveal-child
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#3A3026]"
        >
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441] mb-1">
              Popular Releases
            </div>
            <SplitHeading
              text="Top Tracks"
              as="h2"
              className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
            />
          </div>
          <button
            onClick={() => onNavigate('music')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D9A441] hover:text-[#E5B355] transition-colors cursor-pointer"
          >
            <span>View All 15 in Music</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 8 Track Cards in 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {homeTopTracks.map((track, idx) => (
            <div key={track.id} data-reveal-child className="relative">
              <div className="absolute top-3 right-3 z-10 text-[11px] font-mono text-[#A0988A]">
                #{idx + 1}
              </div>
              <BandLabPlayer
                id={track.id}
                title={track.title}
                plays={track.plays}
                duration={track.duration}
                coverUrl={track.coverUrl}
              />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: PULL QUOTES (STRICTLY 'Old school but nice' & 'Vol For Life') */}
      <section ref={quotesRef} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-child
          className="py-12 px-6 sm:px-12 border-y border-[#3A3026] text-center space-y-10 card-hover-effect bg-[#1A1410]"
        >
          <div className="space-y-4">
            <span className="text-[#D9A441] font-serif text-5xl leading-none">&ldquo;</span>
            <div className="font-serif italic text-3xl sm:text-5xl text-[#F5EEDD] max-w-2xl mx-auto leading-tight">
              <SplitHeading text={ARTIST.tagline} as="h3" rotate={3} />
            </div>
            <div className="w-16 h-[1px] bg-[#D9A441] mx-auto mt-4" />
            <p className="text-xs uppercase tracking-widest text-[#A0988A]">Jadavine Signature Statement</p>
          </div>

          <div className="pt-6 space-y-3">
            <SplitHeading
              text="Vol For Life"
              as="h4"
              className="font-serif text-2xl sm:text-4xl font-bold text-[#D9A441] tracking-wider uppercase"
            />
            <p className="text-xs text-[#BDB4A4] tracking-wide">
              Tennessee roots · Knoxville bred · 100% authentic
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: VERIFIED PLATFORMS & BOOKING TEASER */}
      <section ref={platformsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Verified Platforms (BandLab + YouTube ONLY) */}
          <div
            data-reveal-child
            className="lg:col-span-7 bg-[#1E1813] border border-[#3A3026] p-8 space-y-6 card-hover-effect"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D9A441]">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Channels</span>
            </div>

            <SplitHeading
              text="Verified Streaming & Video"
              as="h3"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EEDD]"
            />

            <p className="text-sm text-[#BDB4A4] leading-relaxed">
              Jadavine distributes official music through BandLab and video drops via YouTube.
              Subscribe and follow for daily new cuts and studio revisions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <a
                href={ARTIST.bandlabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#171310] border border-[#3A3026] hover:border-[#D9A441] transition-all group block card-hover-effect"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#D9A441]">Platform 01</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A0988A] group-hover:text-[#D9A441] transition-colors" />
                </div>
                <h4 className="text-lg font-bold text-[#F5EEDD] group-hover:text-[#D9A441] transition-colors">
                  BandLab
                </h4>
                <p className="text-xs text-[#8A8275] mt-1">{ARTIST.bandlabHandle}</p>
                <p className="text-xs text-[#BDB4A4] mt-2 font-mono">1,314 Followers · 145 Songs</p>
              </a>

              <a
                href={ARTIST.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#171310] border border-[#3A3026] hover:border-[#D9A441] transition-all group block card-hover-effect"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#D9A441]">Platform 02</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A0988A] group-hover:text-[#D9A441] transition-colors" />
                </div>
                <h4 className="text-lg font-bold text-[#F5EEDD] group-hover:text-[#D9A441] transition-colors">
                  YouTube
                </h4>
                <p className="text-xs text-[#8A8275] mt-1">{ARTIST.youtubeHandle}</p>
                <p className="text-xs text-[#BDB4A4] mt-2 font-mono">Official Channel</p>
              </a>
            </div>
          </div>

          {/* Booking / Inquiry Teaser linking to Connect */}
          <div
            data-reveal-child
            className="lg:col-span-5 bg-[#231C16] border border-[#3A3026] p-8 flex flex-col justify-between space-y-6 card-hover-effect"
          >
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#D9A441]">
                Professional Inquiries
              </div>
              <SplitHeading
                text="Booking & Collaborations"
                as="h3"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EEDD]"
              />
              <p className="text-sm text-[#BDB4A4] leading-relaxed">
                For vocal features, production collaborations, festival inquiries, and studio sessions with Jadavine.
              </p>
            </div>

            <div className="pt-6 border-t border-[#3A3026]">
              <button
                onClick={() => onNavigate('connect')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D9A441] text-[#171310] font-semibold text-xs tracking-wider uppercase hover:bg-[#E5B355] transition-colors cursor-pointer"
              >
                <span>Go to Connect Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

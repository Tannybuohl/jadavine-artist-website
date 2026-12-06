import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { ARTIST, TENNESSEE_PRIDE_TRACK } from '../data/artistData';
import { BandLabPlayer } from '../components/BandLabPlayer';
import {
  SplitHeading,
  CountUpStat,
  isReducedMotion,
} from '../components/animations';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const influencesRef = useRef<HTMLDivElement>(null);
  const rootsRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReducedMotion() || !containerRef.current) return;

    try {
      const sections = [
        { ref: bioRef, selector: '[data-about-reveal]' },
        { ref: statsRef, selector: '[data-about-reveal]' },
        { ref: influencesRef, selector: '[data-about-reveal]' },
        { ref: rootsRef, selector: '[data-about-reveal]' },
        { ref: closingRef, selector: '[data-about-reveal]' },
      ];

      sections.forEach(({ ref, selector }) => {
        if (!ref.current) return;
        const items = ref.current.querySelectorAll(selector);
        if (items.length > 0) {
          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.8,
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
      console.warn('AboutPage animation error:', err);
    }
  }, []);

  return (
    <div ref={containerRef} className="space-y-20 sm:space-y-28 pb-24">
      {/* SECTION 1: HEADER & BIO VERBATIM */}
      <section ref={bioRef} className="relative border-b border-[#3A3026] pt-8 md:pt-16 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Bio text */}
            <div data-about-reveal className="lg:col-span-7 space-y-6">
              <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
                Artist Biography
              </div>

              <SplitHeading
                text="About Jadavine"
                as="h1"
                className="font-serif text-4xl sm:text-6xl font-black text-[#F5EEDD] tracking-tight"
              />

              {/* Bio Verbatim */}
              <div className="p-6 bg-[#1F1914] border-l-2 border-[#D9A441] space-y-2 card-hover-effect">
                <span className="text-xs font-mono uppercase text-[#A0988A] tracking-wider">
                  Bio (Verbatim)
                </span>
                <p className="font-serif italic text-2xl sm:text-3xl text-[#F5EEDD]">
                  &ldquo;{ARTIST.tagline}&rdquo;
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#BDB4A4] leading-relaxed font-light">
                <p>
                  Writing and recording out of Knoxville, Tennessee, Jadavine crafts timeless Southern soundscapes
                  that balance classic R&amp;B melodic sensitivity with unyielding trap cadence and lyricism.
                </p>
                <p>
                  Known on BandLab under the handle <span className="font-mono text-[#D9A441]">{ARTIST.bandlabHandle}</span>,
                  his catalog spans 145 released tracks, characterized by emotive vocal performance, personal street stories,
                  and deep regional pride.
                </p>
              </div>

              {/* Genres rendered as clean unboxed typography with separators */}
              <div className="pt-2">
                <div className="text-xs uppercase tracking-widest text-[#A0988A] mb-2 font-mono">
                  Sound &amp; Genres
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#F5EEDD]">
                  {ARTIST.genres.map((genre, idx) => (
                    <React.Fragment key={genre}>
                      <span className="font-medium">{genre}</span>
                      {idx < ARTIST.genres.length - 1 && (
                        <span aria-hidden="true" className="text-[#D9A441]">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Profile Photo */}
            <div data-about-reveal className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square bg-[#1E1813] border-2 border-[#3A3026] p-3 shadow-2xl card-hover-effect">
                <div className="w-full h-full overflow-hidden bg-[#171310] group">
                  <img
                    src={ARTIST.profilePhoto}
                    alt="Jadavine portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 text-center text-xs text-[#A0988A] font-mono">
                  Official Profile Image · BandLab
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS BAND WITH COUNT-UP ANIMATIONS */}
      <section ref={statsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-about-reveal
          className="bg-[#1E1813] border border-[#3A3026] p-8 sm:p-10 card-hover-effect"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#2C241C]">
            <div className="space-y-1">
              <CountUpStat
                value={1314}
                className="font-serif text-3xl sm:text-5xl font-bold text-[#D9A441]"
              />
              <div className="text-xs uppercase tracking-widest text-[#A0988A]">BandLab Followers</div>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <CountUpStat
                value={23861}
                className="font-serif text-3xl sm:text-5xl font-bold text-[#F5EEDD]"
              />
              <div className="text-xs uppercase tracking-widest text-[#A0988A]">Total Plays</div>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <CountUpStat
                value={145}
                className="font-serif text-3xl sm:text-5xl font-bold text-[#D9A441]"
              />
              <div className="text-xs uppercase tracking-widest text-[#A0988A]">Catalog Songs</div>
            </div>

            <div className="space-y-1 pt-4 md:pt-0">
              <CountUpStat
                value={75}
                className="font-serif text-3xl sm:text-5xl font-bold text-[#F5EEDD]"
              />
              <div className="text-xs uppercase tracking-widest text-[#A0988A]">Released in 2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INFLUENCES (4 CARDS WITH HOVER LIFT & GLOW) */}
      <section ref={influencesRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div data-about-reveal className="border-b border-[#3A3026] pb-4">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441] mb-1">
            Artistic Heritage
          </div>
          <SplitHeading
            text="Key Musical Influences"
            as="h2"
            className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
          />
          <p className="text-xs text-[#A0988A] mt-1">
            The foundational artists shaping Jadavine&apos;s melodic ear and narrative focus
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTIST.influences.map((inf, idx) => (
            <div
              key={inf.name}
              data-about-reveal
              className="bg-[#1E1813] border border-[#3A3026] hover:border-[#D9A441]/50 p-6 space-y-3 transition-colors card-hover-effect"
            >
              <div className="text-xs font-mono text-[#D9A441]">0{idx + 1}</div>
              <h3 className="font-serif text-2xl font-bold text-[#F5EEDD]">
                {inf.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#BDB4A4] leading-relaxed">
                {inf.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: KNOXVILLE ROOTS & 'VOL FOR LIFE' SECTION */}
      <section ref={rootsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-about-reveal
          className="border border-[#3A3026] bg-[#221A14] p-8 sm:p-12 space-y-8 card-hover-effect"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
                <MapPin className="w-4 h-4" />
                <span>Knoxville Roots</span>
              </div>

              <SplitHeading
                text="Vol For Life"
                as="h2"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#F5EEDD]"
              />

              <p className="text-sm sm:text-base text-[#BDB4A4] leading-relaxed">
                East Tennessee is etched into every line and rhythm. The pride of the University of Tennessee Volunteers
                and the culture of Knoxville inspire the breakout state anthem &ldquo;Vol For Life&rdquo;, boasting
                over 2,111 plays on BandLab.
              </p>

              <div className="pt-2 text-xs text-[#D9A441] font-mono">
                Knoxville, TN, USA · 2,111 Verified Plays
              </div>
            </div>

            {/* Tennessee Pride Track Inline Embed */}
            <div className="lg:col-span-6">
              <div className="space-y-2">
                <div className="text-xs text-[#A0988A] uppercase tracking-wider">
                  Featured Anthem Player
                </div>
                <BandLabPlayer
                  id={TENNESSEE_PRIDE_TRACK.id}
                  title={TENNESSEE_PRIDE_TRACK.title}
                  plays={TENNESSEE_PRIDE_TRACK.plays}
                  duration={TENNESSEE_PRIDE_TRACK.duration}
                  coverUrl={TENNESSEE_PRIDE_TRACK.coverUrl}
                  highlight
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING QUOTE VERBATIM */}
      <section ref={closingRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div data-about-reveal className="py-12 border-y border-[#3A3026] space-y-4 card-hover-effect bg-[#19130F]">
          <span className="text-[#D9A441] font-serif text-5xl leading-none">&ldquo;</span>
          <div className="font-serif italic text-3xl sm:text-5xl text-[#F5EEDD] leading-tight">
            <SplitHeading text={ARTIST.tagline} as="p" rotate={2.5} />
          </div>
          <div className="w-12 h-[1px] bg-[#D9A441] mx-auto mt-4" />
          <p className="text-xs uppercase tracking-widest text-[#A0988A]">
            Jadavine · Knoxville, TN
          </p>
        </div>
      </section>
    </div>
  );
};

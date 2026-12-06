import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { ARTIST } from '../data/artistData';
import { SplitHeading, isReducedMotion } from '../components/animations';

export const ConnectPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enquiryType: 'Collaboration',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const platformsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReducedMotion() || !pageRef.current) return;

    try {
      const sections = [
        { ref: headerRef, selector: '[data-connect-reveal]' },
        { ref: platformsRef, selector: '[data-connect-reveal]' },
        { ref: formRef, selector: '[data-connect-reveal]' },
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
      console.warn('ConnectPage animation error:', err);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      enquiryType: 'Collaboration',
      message: '',
    });
  };

  return (
    <div ref={pageRef} className="space-y-16 sm:space-y-24 pb-24">
      {/* Header */}
      <section ref={headerRef} className="relative border-b border-[#3A3026] pt-8 md:pt-16 pb-12">
        <div data-connect-reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441]">
            Direct Channels
          </div>
          <SplitHeading
            text="Connect & Inquiries"
            as="h1"
            className="font-serif text-4xl sm:text-6xl font-black text-[#F5EEDD] tracking-tight"
          />
          <p className="text-[#BDB4A4] text-base sm:text-lg max-w-2xl font-light">
            Stream official releases on verified platforms and submit professional collaboration inquiries.
          </p>
        </div>
      </section>

      {/* Main Grid: Platforms & Booking Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Platform Cards ONLY (BandLab + YouTube) */}
          <div ref={platformsRef} className="lg:col-span-5 space-y-6">
            <div data-connect-reveal className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9A441]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Platforms</span>
              </div>
              <SplitHeading
                text="Official Channels"
                as="h2"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EEDD]"
              />
              <p className="text-sm text-[#BDB4A4]">
                Follow Jadavine directly on his official streaming and video hubs:
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* BandLab Card with card hover lift & glow */}
              <div
                data-connect-reveal
                className="bg-[#1E1813] border border-[#3A3026] p-6 space-y-4 card-hover-effect cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#D9A441] uppercase tracking-wider">
                      Primary Audio Platform
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#F5EEDD] mt-1">
                      BandLab
                    </h3>
                    <p className="text-xs text-[#8A8275] font-mono mt-0.5">
                      {ARTIST.bandlabHandle}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#2A2119] flex items-center justify-center text-[#D9A441]">
                    <span className="font-bold text-sm">BL</span>
                  </div>
                </div>

                <div className="text-xs text-[#BDB4A4] space-y-1">
                  <p>1,314 Followers · 23,861 Plays · 145 Songs</p>
                  <p className="text-[#8A8275]">Studio revisions and new releases</p>
                </div>

                <div className="pt-2">
                  <a
                    href={ARTIST.bandlabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-3 bg-[#D9A441] text-[#171310] font-semibold text-xs tracking-wider uppercase hover:bg-[#E5B355] transition-colors"
                  >
                    <span>Follow on BandLab</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* YouTube Card with card hover lift & glow */}
              <div
                data-connect-reveal
                className="bg-[#1E1813] border border-[#3A3026] p-6 space-y-4 card-hover-effect cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#D9A441] uppercase tracking-wider">
                      Official Visuals
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#F5EEDD] mt-1">
                      YouTube
                    </h3>
                    <p className="text-xs text-[#8A8275] font-mono mt-0.5">
                      {ARTIST.youtubeHandle}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#2A2119] flex items-center justify-center text-[#D9A441]">
                    <span className="font-bold text-sm">YT</span>
                  </div>
                </div>

                <div className="text-xs text-[#BDB4A4] space-y-1">
                  <p>Music videos, studio sessions, and visual releases</p>
                </div>

                <div className="pt-2">
                  <a
                    href={ARTIST.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-3 bg-[#241D17] border border-[#3A3026] text-[#F5EEDD] hover:border-[#D9A441] hover:text-[#D9A441] font-semibold text-xs tracking-wider uppercase transition-colors"
                  >
                    <span>Visit YouTube Channel</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking / Collaboration Form (UNWIRED) */}
          <div
            ref={formRef}
            className="lg:col-span-7 bg-[#1E1813] border border-[#3A3026] p-6 sm:p-10 space-y-6 card-hover-effect"
          >
            <div data-connect-reveal>
              <div className="text-xs font-semibold tracking-widest uppercase text-[#D9A441] mb-1">
                Artist Inquiries
              </div>
              <SplitHeading
                text="Booking & Collaboration"
                as="h2"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#F5EEDD]"
              />
              <p className="text-xs sm:text-sm text-[#BDB4A4] mt-1">
                Send a proposal for vocal features, music production, or media coverage.
              </p>
            </div>

            {submitted ? (
              <div
                data-connect-reveal
                className="p-8 bg-[#171310] border border-[#D9A441]/40 space-y-4 text-center card-hover-effect"
              >
                <div className="w-12 h-12 rounded-full bg-[#D9A441]/10 text-[#D9A441] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#F5EEDD]">
                  Design Preview
                </h3>
                <p className="text-sm text-[#D9A441] font-medium max-w-md mx-auto">
                  This form is a design preview — enquiries are not sent anywhere yet.
                </p>
                <p className="text-xs text-[#A0988A] max-w-sm mx-auto">
                  To reach Jadavine directly, please connect via his official BandLab profile.
                </p>
                <div className="pt-4 flex items-center justify-center gap-4">
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#BDB4A4] hover:text-[#F5EEDD] border border-[#3A3026] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                  <a
                    href={ARTIST.bandlabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#D9A441] text-[#171310] hover:bg-[#E5B355] transition-colors"
                  >
                    Go to BandLab
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div data-connect-reveal className="space-y-1.5">
                    <label
                      htmlFor="connect-name"
                      className="block text-xs uppercase tracking-wider text-[#A0988A] font-medium"
                    >
                      Your Name
                    </label>
                    <input
                      id="connect-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#171310] border border-[#3A3026] text-[#F5EEDD] text-sm focus:outline-none focus:border-[#D9A441] transition-colors"
                    />
                  </div>

                  <div data-connect-reveal className="space-y-1.5">
                    <label
                      htmlFor="connect-email"
                      className="block text-xs uppercase tracking-wider text-[#A0988A] font-medium"
                    >
                      Your Email
                    </label>
                    <input
                      id="connect-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter contact email"
                      className="w-full px-4 py-3 bg-[#171310] border border-[#3A3026] text-[#F5EEDD] text-sm focus:outline-none focus:border-[#D9A441] transition-colors"
                    />
                  </div>
                </div>

                <div data-connect-reveal className="space-y-1.5">
                  <label
                    htmlFor="connect-type"
                    className="block text-xs uppercase tracking-wider text-[#A0988A] font-medium"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="connect-type"
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#171310] border border-[#3A3026] text-[#F5EEDD] text-sm focus:outline-none focus:border-[#D9A441] transition-colors"
                  >
                    <option value="Collaboration">Collaboration / Co-Writing</option>
                    <option value="Feature">Vocal Feature Request</option>
                    <option value="Beat Licensing">Production &amp; Beat Licensing</option>
                    <option value="Press">Press &amp; Media Interview</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>

                <div data-connect-reveal className="space-y-1.5">
                  <label
                    htmlFor="connect-message"
                    className="block text-xs uppercase tracking-wider text-[#A0988A] font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="connect-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, timeline, and vision..."
                    className="w-full px-4 py-3 bg-[#171310] border border-[#3A3026] text-[#F5EEDD] text-sm focus:outline-none focus:border-[#D9A441] transition-colors resize-none"
                  />
                </div>

                <div data-connect-reveal className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-[#D9A441] text-[#171310] font-bold text-xs tracking-widest uppercase hover:bg-[#E5B355] transition-colors cursor-pointer shadow-lg shadow-[#D9A441]/10 hover:-translate-y-0.5"
                  >
                    <span>Submit Enquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p data-connect-reveal className="text-xs text-[#D9A441] pt-2">
                  This form is a design preview — enquiries are not sent anywhere yet.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

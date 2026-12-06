import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once safely
if (typeof window !== 'undefined') {
  try {
    gsap.registerPlugin(ScrollTrigger);
  } catch (err) {
    console.warn('ScrollTrigger registration error:', err);
  }
}

/** Check if reduced motion is requested */
export const isReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * FAIL-SAFE: Global safety fallback
 * Content must NEVER be left blank if an animation fails or halts.
 * Forces all elements visible and resets any inline opacity/transforms.
 */
export const initGlobalSafetyFallback = () => {
  if (typeof window === 'undefined') return;

  const ensureVisible = () => {
    try {
      const revealElements = document.querySelectorAll<HTMLElement>(
        '[data-reveal], .gsap-reveal-child, .split-word, [data-counter]'
      );
      revealElements.forEach((el) => {
        const style = window.getComputedStyle(el);
        if (style.opacity === '0' || el.style.opacity === '0') {
          el.style.opacity = '1';
          el.style.transform = 'none';
        }
      });
    } catch {
      // Ignore errors in safety sweeper
    }
  };

  // Run on page load
  window.addEventListener('load', () => {
    setTimeout(ensureVisible, 1500);
  });

  // Ultimate 2.5s safety timeout
  setTimeout(ensureVisible, 2500);
};

/**
 * Component: SplitWordHeading
 * Word-by-word split-text reveal: splits text into word spans
 * that rise in with slight rotate and stagger via ScrollTrigger.
 */
interface SplitHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  stagger?: number;
  delay?: number;
  rotate?: number;
}

export const SplitHeading: React.FC<SplitHeadingProps> = ({
  text,
  className = '',
  as: Component = 'h2',
  stagger = 0.06,
  delay = 0,
  rotate = 3.5,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    if (isReducedMotion() || !containerRef.current) return;

    try {
      const wordElements = containerRef.current.querySelectorAll('.split-word-inner');
      if (wordElements.length === 0) return;

      const anim = gsap.from(wordElements, {
        y: '110%',
        rotateZ: rotate,
        opacity: 0,
        duration: 0.85,
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      return () => {
        anim?.kill();
      };
    } catch (err) {
      console.warn('SplitHeading animation error:', err);
    }
  }, [stagger, delay, rotate]);

  return (
    <Component ref={containerRef as any} className={`${className} inline-block`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden mr-[0.26em] last:mr-0 align-top"
        >
          <span className="split-word-inner inline-block transform-gpu will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Component>
  );
};

/**
 * Component: ScrambleText
 * Letter-roll / scramble text effect on marquee titles ('JADAVINE', 'I want you on my side').
 * Cycles randomized characters before resolving progressively to the real string.
 */
interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  triggerOnScroll?: boolean;
}

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789!#$&*';

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  duration = 1.2,
  triggerOnScroll = false,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (isReducedMotion() || hasAnimatedRef.current) {
      setDisplayText(text);
      return;
    }

    const startScramble = () => {
      hasAnimatedRef.current = true;
      const startTime = performance.now();
      const length = text.length;

      const updateFrame = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        const progress = Math.min(1, elapsed / duration);

        const resolvedCount = Math.floor(progress * length);
        let result = '';

        for (let i = 0; i < length; i++) {
          if (text[i] === ' ') {
            result += ' ';
          } else if (i < resolvedCount) {
            result += text[i];
          } else {
            const randomGlyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            result += randomGlyph;
          }
        }

        setDisplayText(result);

        if (progress < 1) {
          requestAnimationFrame(updateFrame);
        } else {
          setDisplayText(text);
        }
      };

      requestAnimationFrame(updateFrame);
    };

    if (triggerOnScroll && elementRef.current) {
      try {
        const st = ScrollTrigger.create({
          trigger: elementRef.current,
          start: 'top 85%',
          once: true,
          onEnter: startScramble,
        });
        return () => st.kill();
      } catch {
        startScramble();
      }
    } else {
      const timer = setTimeout(startScramble, 150);
      return () => clearTimeout(timer);
    }
  }, [text, duration, triggerOnScroll]);

  return (
    <span ref={elementRef} className={className}>
      {displayText}
    </span>
  );
};

/**
 * Component: CountUpStat
 * Counts up from 0 to target value with comma formatting when scrolled into view.
 */
interface CountUpStatProps {
  value: number;
  className?: string;
  duration?: number;
  suffix?: string;
}

export const CountUpStat: React.FC<CountUpStatProps> = ({
  value,
  className = '',
  duration = 1.8,
  suffix = '',
}) => {
  const [displayValue, setDisplayValue] = useState(isReducedMotion() ? value.toLocaleString() : '0');
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReducedMotion() || !elRef.current) {
      setDisplayValue(value.toLocaleString());
      return;
    }

    try {
      const tracker = { val: 0 };
      const st = ScrollTrigger.create({
        trigger: elRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(tracker, {
            val: value,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplayValue(Math.floor(tracker.val).toLocaleString());
            },
            onComplete: () => {
              setDisplayValue(value.toLocaleString());
            },
          });
        },
      });

      return () => st.kill();
    } catch {
      setDisplayValue(value.toLocaleString());
    }
  }, [value, duration]);

  return (
    <div ref={elRef} className={`${className} tabular-nums`} data-counter>
      {displayValue}
      {suffix}
    </div>
  );
};

/**
 * Component: RollingPlays
 * Quick rolling digit animation for play counts on track cards.
 * Uses an independent IntersectionObserver per instance, fires immediately
 * if already in view on mount, and includes a hard 1s fail-safe.
 */
interface RollingPlaysProps {
  plays: number;
}

export const RollingPlays: React.FC<RollingPlaysProps> = ({ plays }) => {
  const [currentPlays, setCurrentPlays] = useState<string>(() =>
    isReducedMotion() ? plays.toLocaleString() : '0'
  );
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (isReducedMotion() || !el) {
      setCurrentPlays(plays.toLocaleString());
      return;
    }

    let started = false;
    let ticked = false;
    let completed = false;
    let tween: gsap.core.Tween | null = null;
    let observer: IntersectionObserver | null = null;
    let visibilityFailSafeTimer: number | null = null;
    let completionGuardTimer: number | null = null;

    const cleanupTriggers = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };

    const snapToFinal = () => {
      if (completed) return;
      completed = true;
      started = true;
      cleanupTriggers();
      if (tween) {
        tween.kill();
        tween = null;
      }
      if (visibilityFailSafeTimer !== null) {
        window.clearTimeout(visibilityFailSafeTimer);
        visibilityFailSafeTimer = null;
      }
      if (completionGuardTimer !== null) {
        window.clearTimeout(completionGuardTimer);
        completionGuardTimer = null;
      }
      setCurrentPlays(plays.toLocaleString());
    };

    const armVisibilityFailSafe = () => {
      if (visibilityFailSafeTimer === null && !completed) {
        visibilityFailSafeTimer = window.setTimeout(() => {
          if (!ticked && !completed) {
            snapToFinal();
          }
        }, 1000);
      }
    };

    const startAnimation = () => {
      if (started || completed) return;
      started = true;
      cleanupTriggers();
      armVisibilityFailSafe();

      try {
        if (typeof gsap === 'undefined' || typeof gsap.to !== 'function') {
          snapToFinal();
          return;
        }

        const tracker = { val: 0 };
        tween = gsap.to(tracker, {
          val: plays,
          duration: 0.9,
          ease: 'power3.out',
          onUpdate: () => {
            ticked = true;
            if (!completed) {
              setCurrentPlays(Math.round(tracker.val).toLocaleString());
            }
          },
          onComplete: () => {
            snapToFinal();
          },
        });

        // Hard completion guard in case the tween is interrupted or throttled
        completionGuardTimer = window.setTimeout(() => {
          if (!completed) {
            snapToFinal();
          }
        }, 1200);
      } catch {
        snapToFinal();
      }
    };

    const isInOrPastViewport = (): boolean => {
      if (!spanRef.current) return false;
      const rect = spanRef.current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const vw = window.innerWidth || document.documentElement.clientWidth;
      // Trigger if inside viewport (with margin) or already scrolled past above
      return rect.top <= vh + 60 && rect.right >= 0 && rect.left <= vw;
    };

    function checkVisibility() {
      if (started || completed) return;
      if (isInOrPastViewport()) {
        armVisibilityFailSafe();
        startAnimation();
      }
    }

    // 1. Check immediately on mount (and after layout paint) in case already in view
    setCurrentPlays('0');
    checkVisibility();
    const mountCheckId = window.requestAnimationFrame(() => {
      checkVisibility();
    });

    // 2. Independent IntersectionObserver per instance
    if (!started && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 60) {
              armVisibilityFailSafe();
              startAnimation();
              break;
            }
          }
        },
        {
          root: null,
          rootMargin: '60px 0px 60px 0px',
          threshold: 0,
        }
      );
      observer.observe(el);
    } else if (!started) {
      snapToFinal();
    }

    // 3. Passive scroll/resize fallback
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(mountCheckId);
      cleanupTriggers();
      if (tween) tween.kill();
      if (visibilityFailSafeTimer !== null) window.clearTimeout(visibilityFailSafeTimer);
      if (completionGuardTimer !== null) window.clearTimeout(completionGuardTimer);
    };
  }, [plays]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {currentPlays} plays
    </span>
  );
};

/**
 * Component: HeroParticles
 * Subtle gold particle canvas (~40 floating dust particles) in the hero.
 * Lightweight, respects prefers-reduced-motion, pointer-events-none.
 */
export const HeroParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isReducedMotion() || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Create 40 gold dust particles
    const particleCount = 40;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: -0.2 - Math.random() * 0.45,
      opacity: Math.random() * 0.35 + 0.1,
      oscillationSpeed: Math.random() * 0.02 + 0.01,
      oscillationDistance: Math.random() * 1.5 + 0.5,
      angle: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.angle += p.oscillationSpeed;
        p.x += p.speedX + Math.sin(p.angle) * 0.2;
        p.y += p.speedY;

        // Wrap around
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 164, 65, ${p.opacity})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-0 opacity-75"
      aria-hidden="true"
    />
  );
};

/**
 * Component: MarqueeStrip
 * Seamless continuous loop of track and album names with gold separators.
 * Pauses on hover.
 */
interface MarqueeStripProps {
  items: string[];
  speed?: string;
  className?: string;
}

export const MarqueeStrip: React.FC<MarqueeStripProps> = ({
  items,
  speed = '35s',
  className = '',
}) => {
  // Duplicate for seamless 100% infinite scroll
  const marqueeItems = [...items, ...items];

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-[#3A3026] bg-[#140F0D] py-3 select-none ${className}`}
    >
      <div
        className="flex items-center w-max animate-marquee-smooth"
        style={{ animationDuration: speed }}
      >
        {marqueeItems.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-serif italic text-sm tracking-wide text-[#F5EEDD]/80 hover:text-[#D9A441] transition-colors px-4">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9A441]/60 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Component: PageCurtain
 * Short gold curtain/wipe overlay that executes during page navigation.
 */
interface PageCurtainProps {
  isTransitioning: boolean;
}

export const PageCurtain: React.FC<PageCurtainProps> = ({ isTransitioning }) => {
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!curtainRef.current) return;
    const curtain = curtainRef.current;

    if (isReducedMotion()) {
      curtain.style.opacity = '0';
      curtain.style.pointerEvents = 'none';
      return;
    }

    if (isTransitioning) {
      try {
        const tl = gsap.timeline();
        tl.set(curtain, { display: 'block', transformOrigin: 'top', scaleY: 0, opacity: 1 })
          .to(curtain, { scaleY: 1, duration: 0.28, ease: 'power3.inOut' })
          .set(curtain, { transformOrigin: 'bottom' })
          .to(curtain, { scaleY: 0, duration: 0.32, ease: 'power3.inOut' })
          .set(curtain, { display: 'none' });
      } catch {
        curtain.style.display = 'none';
      }
    }
  }, [isTransitioning]);

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-[100] hidden bg-gradient-to-b from-[#2A2016] via-[#D9A441] to-[#171310] pointer-events-none"
      aria-hidden="true"
    />
  );
};

/**
 * Hook: useScrollReveal
 * Attaches a staggered fade & slide-in ScrollTrigger to child elements
 */
export const useScrollReveal = (
  containerRef: React.RefObject<HTMLElement | null>,
  selector = '[data-reveal]',
  stagger = 0.08
) => {
  useEffect(() => {
    if (isReducedMotion() || !containerRef.current) return;

    try {
      const elements = containerRef.current.querySelectorAll(selector);
      if (elements.length === 0) return;

      const anim = gsap.from(elements, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      return () => {
        anim?.kill();
      };
    } catch (err) {
      console.warn('Scroll reveal error:', err);
    }
  }, [containerRef, selector, stagger]);
};

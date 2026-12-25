import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ChevronDown, Sun, Moon } from 'lucide-react';
import { company, navigation } from '../data/company';
import { useMagneticButton } from '../hooks/useMagneticButton';
import { events, trackEvent } from '../config/tracking';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_INTERVAL_MS = 3000;
const CROSSFADE_DURATION_MS = 950;

const ELEVATION_SLIDES = [
  {
    id: 'elevation-day',
    mode: 'day',
    shortLabel: 'Daylight',
    image: company.heroElevationImage || '/images/hero/elivation/optimized/day.webp',
    alt: `${company.name} Salem showroom architectural elevation in bright daylight showcasing KRAFT HOMES, Siemens, Bosch, and Häfele signage`,
    caption: 'Salem Experience Centre — Daylight Elevation',
    objectPositionClass: 'object-cover object-[center_32%]',
    fallbackGradient:
      'radial-gradient(circle at 72% 32%, rgba(179, 154, 125, 0.24) 0%, rgba(36, 31, 27, 0.92) 48%, #141414 100%)',
  },
  {
    id: 'elevation-night',
    mode: 'night',
    shortLabel: 'Night View',
    image: company.heroElevationNightImage || '/images/hero/elivation/optimized/night.webp',
    alt: `${company.name} Salem showroom illuminated architectural night elevation with glowing KH monogram and warm showroom window lighting`,
    caption: 'Salem Experience Centre — Night Elevation',
    objectPositionClass: 'object-cover object-center',
    fallbackGradient:
      'linear-gradient(135deg, #141414 0%, #191D28 48%, #2B241E 82%, #141414 100%)',
  },
];

function Hero({ revealReady = true }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const contentRef = useRef(null);
  const fadeTimeoutRef = useRef(null);
  const hasAnimatedEntranceRef = useRef(false);

  const primaryMagnetic = useMagneticButton(0.2);
  const secondaryMagnetic = useMagneticButton(0.2);

  const collectionsHref =
    navigation.find((item) => item.id === 'collections')?.href || '#collections';
  const contactHref =
    navigation.find((item) => item.id === 'contact')?.href || '#contact';

  const goToSlide = useCallback((nextIndex) => {
    setCurrentSlide((prev) => {
      const normalized = (nextIndex + ELEVATION_SLIDES.length) % ELEVATION_SLIDES.length;
      if (normalized === prev) return prev;
      setPreviousSlide(prev);
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current);
      }
      fadeTimeoutRef.current = setTimeout(() => {
        setPreviousSlide(null);
      }, CROSSFADE_DURATION_MS);
      return normalized;
    });
  }, []);

  const handleNextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const handlePrevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  // Automatic 3-second Day <-> Night architectural transition
  useEffect(() => {
    const intervalId = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    return () => {
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, []);

  // Synchronized hero headline & CTA entrance when cabinet doors part open
  useEffect(() => {
    if (!revealReady || hasAnimatedEntranceRef.current) return undefined;
    hasAnimatedEntranceRef.current = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const revealItems = contentRef.current?.querySelectorAll('.hero-reveal');
      if (revealItems && revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power4.out',
            delay: 0.08,
            clearProps: 'transform,opacity',
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [revealReady]);

  // Subtle background parallax on desktop scroll
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (parallaxRef.current && sectionRef.current && window.innerWidth >= 768) {
        gsap.to(parallaxRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleImageError = useCallback((slideId) => {
    setFailedImages((prev) => ({ ...prev, [slideId]: true }));
  }, []);

  const scrollToTarget = useCallback((selector) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const activeSlide = ELEVATION_SLIDES[currentSlide] || ELEVATION_SLIDES[0];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label={`${company.name} Hero Showcase`}
      className="group relative flex flex-col justify-between md:block md:h-screen md:min-h-[680px] w-full overflow-hidden bg-carbon text-pure-white select-none pt-20 md:pt-0 pb-14 md:pb-0"
    >
      <style>{`
        @keyframes elevationCycleProgress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>

      {/* Building Elevation Stage: Full-width clean panorama on mobile, full-bleed parallax on desktop */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] shrink-0 md:aspect-auto md:absolute md:inset-0 overflow-hidden bg-carbon">
        <div
          ref={parallaxRef}
          className="pointer-events-none relative h-full w-full md:absolute md:inset-x-0 md:-top-[5%] md:h-[110%] will-change-transform"
          aria-hidden="true"
        >
          {ELEVATION_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            const isExiting = index === previousSlide;
            const imageFailed = Boolean(failedImages[slide.id]);

            return (
              <div
                key={slide.id}
                style={{ transitionDuration: `${CROSSFADE_DURATION_MS}ms` }}
                className={`absolute inset-0 transition-opacity ease-in-out ${
                  isActive
                    ? 'z-10 opacity-100'
                    : isExiting
                      ? 'z-0 opacity-0'
                      : 'z-0 opacity-0'
                }`}
              >
                <div
                  className="relative h-full w-full"
                  style={{ background: slide.fallbackGradient }}
                >
                  {!imageFailed && (
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      onError={() => handleImageError(slide.id)}
                      loading="eager"
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                      className={`h-full w-full ${slide.objectPositionClass}`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Top Header Protection Scrim (preserves full daylight sky & signage brightness) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-28 bg-gradient-to-b from-carbon/65 via-carbon/20 to-transparent md:block"
          aria-hidden="true"
        />

        {/* Lower Courtyard Contrast Scrim (anchors hero text over courtyard without darkening building signage) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 md:h-[52%] bg-gradient-to-t from-carbon via-carbon/80 via-[45%] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-20 hidden md:block bg-gradient-to-r from-carbon/70 via-carbon/25 via-[44%] to-transparent"
          aria-hidden="true"
        />

        {/* Mobile Elevation Mode Pill (sits cleanly on bottom-right corner of mobile elevation frame) */}
        <div
          role="tablist"
          aria-label="Select showroom elevation lighting"
          className="md:hidden absolute bottom-3 right-3 z-30 flex items-center bg-carbon/80 backdrop-blur-md border border-pure-white/20 p-1 shadow-lg"
        >
          {ELEVATION_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            const Icon = slide.mode === 'day' ? Sun : Moon;
            return (
              <button
                key={`mobile-${slide.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToSlide(index)}
                className={`relative flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-body font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isActive ? 'bg-pure-white text-carbon' : 'text-pure-white/80'
                }`}
              >
                <Icon className="w-3 h-3" aria-hidden="true" />
                <span>{slide.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Top-Right Architectural Day / Night Switcher (sits in upper right sky clear of facade signage) */}
      <div
        role="tablist"
        aria-label="Toggle Day and Night showroom elevation"
        className="hidden md:flex absolute top-28 right-6 lg:right-12 z-40 items-center bg-carbon/80 backdrop-blur-md border border-pure-white/25 p-1 shadow-2xl"
      >
        {ELEVATION_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          const Icon = slide.mode === 'day' ? Sun : Moon;
          return (
            <button
              key={`desktop-${slide.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${slide.caption}`}
              onClick={() => goToSlide(index)}
              className={`relative overflow-hidden flex items-center gap-2 px-3.5 py-2 text-[11px] font-body font-semibold uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer ${
                isActive
                  ? 'bg-ivory text-carbon'
                  : 'text-pure-white/80 hover:text-pure-white'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  isActive
                    ? slide.mode === 'day'
                      ? 'text-brand-red'
                      : 'text-carbon'
                    : 'text-bronze'
                }`}
                aria-hidden="true"
              />
              <span>{slide.shortLabel}</span>
              {isActive && (
                <span
                  key={`timer-${currentSlide}`}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red origin-left"
                  style={{
                    animation: `elevationCycleProgress ${SLIDE_INTERVAL_MS}ms linear forwards`,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Subtle Hover Navigation Arrows (Desktop) */}
      <button
        type="button"
        onClick={handlePrevSlide}
        aria-label="Previous elevation view"
        className="absolute left-4 top-1/2 z-40 hidden -translate-y-1/2 items-center justify-center rounded-full border border-pure-white/20 bg-carbon/45 p-3 text-pure-white/85 backdrop-blur-md transition-all duration-300 hover:border-pure-white/60 hover:bg-carbon/75 hover:text-pure-white md:flex md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 focus:outline-none cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={handleNextSlide}
        aria-label="Next elevation view"
        className="absolute right-4 top-1/2 z-40 hidden -translate-y-1/2 items-center justify-center rounded-full border border-pure-white/20 bg-carbon/45 p-3 text-pure-white/85 backdrop-blur-md transition-all duration-300 hover:border-pure-white/60 hover:bg-carbon/75 hover:text-pure-white md:flex md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 focus:outline-none cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
      </button>

      {/* Main Editorial Content */}
      <div className="pointer-events-none relative z-30 flex flex-1 md:flex-none md:h-full w-full flex-col justify-between md:justify-end px-5 pt-6 pb-8 sm:px-10 md:px-14 md:pt-0 md:pb-16 lg:px-20 lg:pb-14">
        <div ref={contentRef} className="pointer-events-auto max-w-3xl">
          <div className="hero-reveal mb-3 flex items-center gap-3 md:mb-3.5">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <p className="eyebrow inline-flex items-center gap-2 px-2.5 py-1 bg-carbon/65 backdrop-blur-sm border border-pure-white/10 text-ivory">
              <span>{company.mantraLead.toUpperCase()}</span>
              <span className="text-brand-red font-bold">
                {company.mantraHighlight.toUpperCase()}
              </span>
            </p>
          </div>

          <h1 className="hero-reveal font-heading text-4xl font-light leading-[1.03] tracking-[-0.02em] text-pure-white sm:text-5xl md:text-6xl lg:text-7xl">
            Where Luxury Meets
            <br className="hidden sm:inline" /> Everyday Living.
          </h1>

          <p className="hero-reveal body-text mt-3.5 max-w-xl text-xs text-pure-white/85 sm:text-sm md:mt-4 md:text-base">
            Discover thoughtfully designed modular kitchens, premium appliances and
            architectural hardware at our Salem Experience Centre.
          </p>

          <div className="hero-reveal mt-6 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-7 md:gap-4">
            <a
              href={collectionsHref}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(collectionsHref);
              }}
              ref={primaryMagnetic.ref}
              onMouseMove={primaryMagnetic.onMouseMove}
              onMouseLeave={primaryMagnetic.onMouseLeave}
              className="magnetic-btn group/btn inline-flex items-center justify-center gap-3 bg-brand-red px-7 py-3.5 md:px-8 md:py-4 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pure-white transition-colors duration-300 hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              <span>Explore Our Collections</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                strokeWidth={1.75}
              />
            </a>

            <a
              href={contactHref}
              onClick={(e) => {
                e.preventDefault();
                trackEvent(events.CONSULTATION_CLICK, { source: 'hero_secondary_cta' });
                scrollToTarget(contactHref);
              }}
              ref={secondaryMagnetic.ref}
              onMouseMove={secondaryMagnetic.onMouseMove}
              onMouseLeave={secondaryMagnetic.onMouseLeave}
              className="magnetic-btn inline-flex items-center justify-center border border-pure-white/55 bg-carbon/45 px-7 py-3.5 md:px-8 md:py-4 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pure-white backdrop-blur-sm transition-all duration-300 hover:border-pure-white hover:bg-pure-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Controls: Elevation Indicator, Scroll Cue, Day/Night Dots */}
      <div className="pointer-events-none relative md:absolute inset-x-0 z-30 flex items-center justify-between px-5 sm:px-10 md:px-14 md:bottom-6 lg:bottom-6 lg:pl-20 lg:pr-36">
        <div className="hidden items-center gap-3 text-xs tracking-[0.18em] text-pure-white/80 uppercase md:flex">
          <span className="font-body font-medium text-pure-white">
            0{currentSlide + 1}
          </span>
          <span className="h-px w-4 bg-pure-white/35" aria-hidden="true" />
          <span className="font-body lg:hidden">0{ELEVATION_SLIDES.length}</span>
          <span className="hidden font-body lg:inline">{activeSlide.caption}</span>
        </div>

        {/* Center Animated Scroll Indicator */}
        <button
          type="button"
          onClick={() => scrollToTarget('#about')}
          aria-label="Scroll down to discover Kraft Homes"
          className="pointer-events-auto mx-auto flex flex-col items-center gap-1 text-pure-white/80 transition-colors duration-300 hover:text-pure-white focus:outline-none md:absolute md:left-1/2 md:-translate-x-1/2 cursor-pointer"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.25em] text-pure-white/70">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
        </button>

        {/* Slide Indicator Dots */}
        <div
          className="pointer-events-auto hidden md:flex items-center gap-2.5"
          role="tablist"
          aria-label="Elevation views"
        >
          {ELEVATION_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${slide.caption}`}
                onClick={() => goToSlide(index)}
                className="group/dot relative flex h-5 items-center justify-center p-1 focus:outline-none cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    isActive
                      ? 'w-7 bg-brand-red'
                      : 'w-1.5 bg-pure-white/45 group-hover/dot:bg-pure-white/85'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hero;

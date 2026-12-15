import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X, ArrowRight, ExternalLink, Clock, Film } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { events, trackEvent } from '../config/tracking';

gsap.registerPlugin(ScrollTrigger);

function TestimonialCard({ item, index, isPlaying, onPlay }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="testimonial-card group relative flex flex-col bg-pure-white border border-light-gray/80 overflow-hidden transition-colors duration-500 hover:border-bronze/60 h-full shadow-sm">
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-carbon">
        {isPlaying && item.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={item.customerName}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => onPlay(item)}
            aria-label={`Play ${item.customerName}`}
            className="relative w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            {item.thumbnailUrl && !imgFailed ? (
              <img
                src={item.thumbnailUrl}
                alt={item.customerName}
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div
                className="w-full h-full bg-gradient-to-br from-[#1C1C1C] via-[#2A241E] to-[#141414]"
                aria-hidden="true"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-carbon/20 to-carbon/20 transition-opacity duration-500 group-hover:opacity-90"
            />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-3 py-1 bg-carbon/70 backdrop-blur-md border border-pure-white/15 text-[10px] font-body font-medium uppercase tracking-[0.18em] text-ivory">
                {item.projectCategory}
              </span>

              {item.duration && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-carbon/75 backdrop-blur-md border border-pure-white/15 text-[11px] font-body font-medium tracking-wider text-pure-white">
                  <Clock className="w-3 h-3 text-bronze" aria-hidden="true" />
                  {item.duration}
                </span>
              )}
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <span className="relative flex items-center justify-center w-16 h-16 rounded-full">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-bronze/60 animate-ping opacity-30 group-hover:opacity-60"
                  style={{ animationDuration: '2.6s' }}
                />
                <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-pure-white/95 text-carbon shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-pure-white">
                  <Play className="w-5 h-5 fill-current translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
              <span className="text-[10px] font-body uppercase tracking-[0.22em] text-ivory/85">
                {String(index + 1).padStart(2, '0')} &mdash; Client Testimonial
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 bg-pure-white mt-auto border-t border-light-gray/60">
        <div className="min-w-0">
          <h3 className="font-heading text-2xl font-medium text-carbon tracking-tight truncate">
            {item.customerName}
          </h3>
          <p className="mt-1 font-body text-xs uppercase tracking-[0.16em] text-bronze font-medium">
            {item.projectCategory}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onPlay(item, true)}
            aria-label={`Open full player for ${item.customerName}`}
            className="inline-flex items-center gap-1.5 text-xs font-body font-medium uppercase tracking-[0.16em] text-carbon hover:text-brand-red transition-colors cursor-pointer"
          >
            <span>{isPlaying ? 'Expand' : 'Play'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {item.shortsUrl && (
            <a
              href={item.shortsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent(events.YOUTUBE_FALLBACK_CLICK, {
                  testimonial_id: item.id,
                  youtube_id: item.youtubeId,
                })
              }
              aria-label={`Watch ${item.customerName} on YouTube`}
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-carbon/15 text-[10px] font-body uppercase tracking-[0.14em] text-carbon/75 hover:border-brand-red hover:text-brand-red transition-colors"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function TestimonialModal({ testimonial, onClose }) {
  useEffect(() => {
    if (!testimonial) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [testimonial, onClose]);

  const hasYouTube = Boolean(testimonial?.youtubeId);

  return (
    <AnimatePresence>
      {testimonial && (
        <motion.div
          key="testimonial-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-carbon/85 backdrop-blur-md"
        >
          <motion.div
            key="testimonial-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-dark-surface border border-pure-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 border-b border-pure-white/10">
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-bronze">
                  {testimonial.projectCategory}
                </p>
                <h3
                  id="testimonial-modal-title"
                  className="font-heading text-2xl font-normal text-pure-white mt-0.5"
                >
                  {testimonial.customerName}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-pure-white/20 text-ivory hover:border-brand-red hover:bg-brand-red hover:text-pure-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[9/16] w-full bg-carbon flex items-center justify-center">
              {hasYouTube ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${testimonial.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                  title={testimonial.customerName}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="p-8 text-center">
                  <Film className="w-8 h-8 text-bronze mx-auto mb-3" />
                  <p className="text-sm text-warm-gray">Video stream unavailable.</p>
                </div>
              )}
            </div>

            {testimonial.shortsUrl && (
              <div className="px-5 py-4 bg-carbon border-t border-pure-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-body text-warm-gray">
                  Prefer full-screen in YouTube app?
                </span>
                <a
                  href={testimonial.shortsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent(events.YOUTUBE_FALLBACK_CLICK, {
                      testimonial_id: testimonial.id,
                      youtube_id: testimonial.youtubeId,
                    })
                  }
                  className="inline-flex items-center gap-2 bg-brand-red hover:bg-pure-white hover:text-carbon text-pure-white px-4 py-2 text-[11px] font-body font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const [activeInlineId, setActiveInlineId] = useState(null);
  const [modalTestimonial, setModalTestimonial] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      }

      if (gridRef.current) {
        gsap.from(gridRef.current, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePlay = (item, openInModal = false) => {
    trackEvent(events.VIDEO_PLAY, {
      testimonial_id: item.id,
      youtube_id: item.youtubeId,
      project_category: item.projectCategory,
    });
    if (openInModal) {
      // Stop inline video before opening fullscreen modal so only one plays at a time
      setActiveInlineId(null);
      setModalTestimonial(item);
    } else {
      // Switching inline player unmounts the previous iframe immediately
      setModalTestimonial(null);
      setActiveInlineId(item.id);
    }
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative bg-ivory text-carbon py-24 md:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-16"
        >
          <div className="max-w-2xl">
            <span className="eyebrow inline-flex items-center gap-3 text-bronze mb-4">
              <span className="h-px w-8 bg-bronze" aria-hidden="true" />
              Client Stories
            </span>
            <h2 className="heading-lg font-heading text-4xl sm:text-5xl lg:text-6xl text-carbon">
              Beautiful Spaces. Happy Customers.
            </h2>
            <p className="body-text mt-4 text-sm sm:text-base text-carbon/75 max-w-xl">
              Hear directly from our customers about their Kraft Homes experience.
            </p>
          </div>
        </div>

        {/* Two Portrait Cards Side-by-Side on Desktop / Stacked cleanly on Mobile */}
        <div
          ref={gridRef}
          className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10"
        >
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={item.id}
              item={item}
              index={index}
              isPlaying={activeInlineId === item.id}
              onPlay={handlePlay}
            />
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-light-gray flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-body text-xs tracking-wide text-warm-gray">
            Genuine homeowner experiences recorded at completed Kraft Homes installations.
          </p>
          <span className="font-body text-[11px] uppercase tracking-[0.2em] text-bronze">
            Salem &bull; Tamil Nadu
          </span>
        </div>
      </div>

      {/* Fullscreen Portrait Video Modal */}
      <TestimonialModal
        testimonial={modalTestimonial}
        onClose={() => setModalTestimonial(null)}
      />
    </section>
  );
}

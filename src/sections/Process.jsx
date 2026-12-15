import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { processSteps } from '../data/process';
import { company } from '../data/company';
import JourneyIllustration from '../components/JourneyIllustrations';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const rowOneLineRef = useRef(null);
  const rowTwoLineRef = useRef(null);
  const mobileLineRef = useRef(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const rowOneSteps = processSteps.slice(0, 4);
  const rowTwoSteps = processSteps.slice(4, 8);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 38,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }

      // Row 1 (01–04) Progressive Red Timeline & Staggered Reveal
      if (rowOneLineRef.current) {
        gsap.from(rowOneLineRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.journey-desktop-row-1',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }

      const rowOneCards = gsap.utils.toArray('.journey-card-row-1');
      if (rowOneCards.length) {
        gsap.from(rowOneCards, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.journey-desktop-row-1',
            start: 'top 80%',
            toggleActions: 'play none none none',
            onEnter: () => setActiveStageIndex(3),
          },
        });
      }

      // Row 2 (05–08) Progressive Red Timeline & Staggered Reveal
      if (rowTwoLineRef.current) {
        gsap.from(rowTwoLineRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.journey-desktop-row-2',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      }

      const rowTwoCards = gsap.utils.toArray('.journey-card-row-2');
      if (rowTwoCards.length) {
        gsap.from(rowTwoCards, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.journey-desktop-row-2',
            start: 'top 82%',
            toggleActions: 'play none none none',
            onEnter: () => setActiveStageIndex(7),
          },
        });
      }

      // Mobile Vertical Connecting Red Timeline
      if (mobileLineRef.current) {
        gsap.from(mobileLineRef.current, {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.journey-mobile-timeline',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      }

      const mobileCards = gsap.utils.toArray('.journey-step-mobile');
      mobileCards.forEach((card, idx) => {
        gsap.from(card, {
          x: -18,
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
            onEnter: () => setActiveStageIndex(idx),
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderDesktopRow = (steps, offsetIndex, rowClass, lineRef) => (
    <div className={`${rowClass} relative`}>
      {/* Progressive Connecting Red Line */}
      <div
        aria-hidden="true"
        className="absolute top-[5.6rem] left-[12.5%] right-[12.5%] h-[1.5px] bg-light-gray"
      >
        <div
          ref={lineRef}
          className="h-full w-full bg-gradient-to-r from-brand-red via-brand-red/85 to-bronze"
        />
      </div>

      <ol className="grid grid-cols-4 gap-6 xl:gap-8 list-none p-0 m-0">
        {steps.map((step, localIdx) => {
          const globalIndex = offsetIndex + localIdx;
          const isHighlighted = globalIndex <= activeStageIndex;

          return (
            <li
              key={step.number}
              onMouseEnter={() => setActiveStageIndex(globalIndex)}
              className={`${
                offsetIndex === 0 ? 'journey-card-row-1' : 'journey-card-row-2'
              } group relative flex flex-col border bg-ivory/45 p-6 transition-all duration-400 hover:bg-pure-white hover:border-brand-red/60 hover:shadow-lg ${
                isHighlighted ? 'border-bronze/55 bg-pure-white/95' : 'border-light-gray'
              }`}
            >
              {/* Top Row: Step Number & Bespoke Stage Illustration */}
              <div className="flex items-center justify-between gap-3 h-16 mb-3">
                <span
                  aria-hidden="true"
                  className={`font-heading text-5xl xl:text-6xl font-light leading-none tracking-tight transition-colors duration-300 select-none ${
                    isHighlighted
                      ? 'text-brand-red'
                      : 'text-brand-red/30 group-hover:text-brand-red'
                  }`}
                >
                  {step.number}
                </span>

                <JourneyIllustration
                  stageNumber={step.number}
                  isActive={isHighlighted}
                />
              </div>

              {/* Timeline Node on Connecting Track */}
              <div className="relative z-10 flex items-center h-6 mb-4">
                <span
                  className={`relative flex items-center justify-center w-4 h-4 rounded-full bg-pure-white border-2 transition-all duration-300 ${
                    isHighlighted
                      ? 'border-brand-red scale-110'
                      : 'border-bronze group-hover:border-brand-red group-hover:scale-110'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                </span>
              </div>

              {/* Stage Title & Copy */}
              <div>
                <span className="sr-only">Stage {step.number}: </span>
                <h3 className="font-body text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-carbon mb-2.5 group-hover:text-brand-red transition-colors">
                  {step.title}
                </h3>
                <p className="font-body text-sm font-light leading-relaxed text-carbon/75">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="relative bg-pure-white text-carbon py-24 md:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-light-gray to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <header ref={headerRef} className="max-w-3xl mb-14 md:mb-20">
          <p className="eyebrow text-brand-red font-semibold mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-[1.5px] bg-brand-red" aria-hidden="true" />
            <span>THE KRAFT HOMES JOURNEY</span>
          </p>

          <h2
            id="journey-heading"
            className="font-heading text-4xl md:text-6xl font-light tracking-tight leading-[1.08] text-carbon"
          >
            Your Dream Home Interior, Step by Step.
          </h2>

          <p className="body-text text-carbon/75 text-base md:text-lg mt-6 max-w-2xl">
            From understanding your dreams to providing dedicated after-sales care,
            our eight-stage journey ensures a thoughtfully planned and personalized
            interior experience.
          </p>
        </header>

        {/* Desktop 4-Column, 2-Row Connected Architectural Timeline (lg+) */}
        <div className="hidden lg:flex flex-col gap-10">
          {renderDesktopRow(rowOneSteps, 0, 'journey-desktop-row-1', rowOneLineRef)}
          {renderDesktopRow(rowTwoSteps, 4, 'journey-desktop-row-2', rowTwoLineRef)}
        </div>

        {/* Mobile & Tablet Vertical Connected Timeline (< lg) */}
        <div className="journey-mobile-timeline lg:hidden relative">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-4 sm:left-5 w-[1.5px] bg-light-gray"
          >
            <div
              ref={mobileLineRef}
              className="w-full h-full bg-gradient-to-b from-brand-red via-brand-red/80 to-bronze"
            />
          </div>

          <ol className="space-y-8 sm:space-y-10 list-none p-0 m-0">
            {processSteps.map((step, idx) => {
              const isHighlighted = idx <= activeStageIndex;
              return (
                <li
                  key={step.number}
                  className="journey-step-mobile group relative pl-12 sm:pl-16"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 sm:left-5 top-4 -translate-x-1/2 z-10 flex items-center justify-center w-4 h-4 rounded-full bg-pure-white border-2 ${
                      isHighlighted ? 'border-brand-red' : 'border-bronze'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                  </div>

                  <div className="border border-light-gray bg-ivory/45 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span
                        aria-hidden="true"
                        className="font-heading text-5xl font-light leading-none text-brand-red select-none"
                      >
                        {step.number}
                      </span>
                      <JourneyIllustration stageNumber={step.number} isActive />
                    </div>

                    <span className="sr-only">Stage {step.number}: </span>
                    <h3 className="font-body text-sm font-bold uppercase tracking-[0.16em] text-carbon mb-2">
                      {step.title}
                    </h3>

                    <p className="font-body text-sm font-light leading-relaxed text-carbon/75">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Closing Signature Mantra Banner */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-light-gray flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <p className="font-heading italic text-xl md:text-2xl text-carbon/75">
              Because your dream matters to us...
            </p>
            <p className="font-heading text-3xl md:text-4xl font-medium tracking-tight text-carbon">
              {company.mantraLead}{' '}
              <span className="text-brand-red">{company.mantraHighlight}</span>
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 bg-carbon text-pure-white hover:bg-brand-red px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 self-start md:self-auto"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

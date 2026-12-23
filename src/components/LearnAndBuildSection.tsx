
import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DeckCard {
  id: string;
  num: string;
  title: string;
  caption: string;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: 'workshops',
    num: '01',
    title: 'Hands-on Workshops',
    caption:
      'Guided coding sessions in campus lecture halls to configure AWS environments and deploy real apps.',
  },
  {
    id: 'speakers',
    num: '02',
    title: 'Invited AWS Professionals',
    caption:
      'Learn directly from AWS Developer Advocates, Community Builders, and working cloud architects.',
  },
  {
    id: 'qa',
    num: '03',
    title: 'Interactive Live Demos',
    caption:
      'Ask questions live, join cloud quizzes, and explore how real-world systems scale on AWS.',
  },
  {
    id: 'hackathons',
    num: '04',
    title: 'Projects & Study Jams',
    caption:
      'Collaborate across branches on hackathons, cloud projects, and AWS certification study jams.',
  },
  {
    id: 'mentorship',
    num: '05',
    title: 'Mentorship & ₹0 Pass',
    caption:
      'Open to every MUJ student across all years and branches, with all workshops and sessions free.',
  },
  {
    id: 'deploy',
    num: '06',
    title: 'Localhost to Cloud Host',
    caption:
      'Go from writing your first backend endpoint to deploying live, scalable applications on AWS.',
  },
  {
    id: 'careers',
    num: '07',
    title: 'Career Talks & Quizzes',
    caption:
      'Placement insights, real-world architecture breakdowns, and interactive cloud quiz rounds with goodies.',
  },
  {
    id: 'community',
    num: '08',
    title: 'A Builder Community',
    caption:
      'Connect with fellow student developers, domain leads, and mentors building together at MUJ.',
  },
];

// Student Pass
function StudentPass() {
  const reduceMotion = useReducedMotion();
  const stub = useAnimationControls();
  const dragged = useRef(false);
  const tearing = useRef(false);

  const goToEvents = () => {
    const el = document.getElementById('events');

    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    } else {
      window.location.hash = 'events';
    }
  };

  const tearOff = async () => {
    if (tearing.current) return;

    tearing.current = true;

    const scrollTimer = window.setTimeout(() => {
      goToEvents();
    }, reduceMotion ? 0 : 280);

    try {
      if (!reduceMotion) {
        await stub.start({
          x: 24,
          y: 90,
          rotate: 14,
          opacity: 0,
          transition: { duration: 0.35, ease: 'easeIn' },
        });
      }
    } finally {
      window.clearTimeout(scrollTimer);
      goToEvents();

      stub.set({ x: 0, y: -12, rotate: 0 });

      await stub.start({
        y: 0,
        opacity: 1,
        transition: { delay: 0.6, duration: 0.3 },
      });

      tearing.current = false;
    }
  };

  const notch =
    'absolute w-5 h-5 rounded-full bg-white border border-black/20';

  return (
    <div className="max-w-2xl mx-auto flex flex-col sm:flex-row -rotate-1 text-[#111111]">
      <div className="relative flex-1 overflow-hidden bg-[#f5f3ef] border border-black/20 rounded-t-xl sm:rounded-tr-none sm:rounded-l-xl p-5 sm:p-6 flex items-center gap-5">
        <span className="text-5xl sm:text-6xl font-bold tracking-[-0.06em] leading-none text-[#9b5cff]">
          ₹0
        </span>

        <div>
          <p className="font-bold tracking-tight text-base sm:text-lg">
            Student Member Pass
          </p>
          <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">
            Admits any enrolled MUJ student, every year and branch.
          </p>
        </div>

        <span className={`${notch} -bottom-2.5 -left-2.5 sm:hidden`} />
        <span className={`${notch} -bottom-2.5 -right-2.5 sm:bottom-auto sm:-top-2.5`} />
        <span className={`${notch} hidden sm:block -bottom-2.5 -right-2.5`} />
      </div>

      <motion.a
        href="#events"
        draggable={false}
        animate={stub}
        drag={!reduceMotion}
        dragSnapToOrigin={!tearing.current}
        dragElastic={0.6}
        whileHover={reduceMotion ? undefined : { rotate: 3, x: 4 }}
        onPointerDown={() => {
          dragged.current = false;
        }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (
            Math.hypot(info.offset.x, info.offset.y) > 24 ||
            Math.hypot(info.velocity.x, info.velocity.y) > 250
          ) {
            tearOff();
          }
        }}
        onClick={(e) => {
          e.preventDefault();

          if (!dragged.current || e.detail === 0) {
            tearOff();
          }
        }}
        className="relative z-10 touch-none cursor-grab active:cursor-grabbing bg-[#111111] text-white hover:!text-white rounded-b-xl sm:rounded-bl-none sm:rounded-r-xl border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-white/50 px-7 py-4 sm:w-44 flex flex-col items-center justify-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2"
      >
        <span className="font-bold text-sm">See events</span>
        <span className="mt-1 text-[11px] text-white/60">tear here</span>
      </motion.a>
    </div>
  );
}

export default function LearnAndBuildSection() {
  // Start from the FIRST slide
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);

    checkMobile();

    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Previous slide
  const handlePrev = () => {
    setActiveIndex((prev) =>
      (prev - 1 + DECK_CARDS.length) % DECK_CARDS.length
    );
  };

  // Next slide
  const handleNext = () => {
    setActiveIndex((prev) =>
      (prev + 1) % DECK_CARDS.length
    );
  };

  // Automatically advance every 6 seconds.
  // Changing slides manually also resets the timer.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        (prev + 1) % DECK_CARDS.length
      );
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  // Click left/right half of the deck to navigate
  const handleSlideClick = (event: MouseEvent<HTMLDivElement>) => {
    const deck = event.currentTarget.parentElement;

    if (!deck) return;

    const bounds = deck.getBoundingClientRect();
    const midpoint = bounds.left + bounds.width / 2;

    if (event.clientX < midpoint) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  // Calculate circular deck offsets
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    const total = DECK_CARDS.length;

    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;

    return diff;
  };

  return (
    <section
      id="what-we-do"
      className="scroll-mt-16 pt-16 sm:pt-24 pb-14 sm:pb-20 border-b border-black/10 bg-white aws-grid-bg overflow-hidden"
    >
      <div id="perks" className="sr-only" />

      <div className="max-w-6xl mx-auto px-4">

        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-tight sm:leading-none mb-4 text-[#111111]">
            How We <span className="text-[#9b5cff]">Learn &amp; Build</span>
          </h2>

          <p className="text-[#52525b] text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From{' '}
            <span className="aws-highlight font-medium text-[#111111]">
              campus workshops
            </span>{' '}
            and{' '}
            <span className="aws-highlight font-medium text-[#111111]">
              hackathons
            </span>{' '}
            to direct sessions with invited AWS professionals.
          </p>
        </motion.div>

        {/* Text-based Poster Deck */}
        <div className="relative h-[260px] sm:h-[330px] md:h-[360px] flex items-center justify-center mb-6 sm:mb-8 select-none">

          {DECK_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const xStep = isMobile ? 42 : 148;
            const translateX = offset * xStep;
            const rotate = offset * (isMobile ? 4.5 : 5.5);

            const scale = isCenter
              ? 1
              : absOffset === 1
                ? 0.88
                : 0.76;

            const translateY = absOffset * (isMobile ? 8 : 12);
            const zIndex = 30 - absOffset * 10;

            const opacity =
              absOffset > 2
                ? 0
                : isCenter
                  ? 1
                  : absOffset === 1
                    ? 0.92
                    : 0.75;

            return (
              <motion.div
                key={card.id}
                onClick={handleSlideClick}
                animate={{
                  x: translateX,
                  y: translateY,
                  rotate,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                }}
                style={{
                  zIndex,
                  pointerEvents: opacity === 0 ? 'none' : 'auto',
                }}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={`${card.title}. Click left or right side to navigate.`}
                className={`absolute w-[280px] sm:w-[390px] md:w-[440px] aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border transition-shadow duration-300 bg-[#111111] ${
                  isCenter
                    ? 'border-black/20 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.32)]'
                    : 'border-white/10 shadow-md'
                }`}
              >
                {/* Minimal text-only poster background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#24202d] via-[#111111] to-[#090909]" />

                {/* Subtle decorative accent */}
                <div
                  className={`absolute top-0 left-0 w-full h-1 transition-opacity duration-300 ${
                    isCenter ? 'bg-[#9b5cff]' : 'bg-white/20'
                  }`}
                />

                {/* Poster Number */}
                <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
                  <span
                    className={`text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm ${
                      isCenter
                        ? 'bg-white text-[#111111]'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {card.num}
                  </span>
                </div>

                {/* Bottom Card Copy */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-left transition-opacity duration-200 ${
                    isCenter
                      ? 'opacity-100'
                      : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-[90%]">
                    {card.caption}
                  </p>
                </div>

                {/* Decorative bottom accent */}
                <div className="absolute bottom-0 left-0 h-1 w-1/4 bg-[#9b5cff]" />
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Deck Controls */}
        <div className="flex items-center justify-center gap-4 mb-10 sm:mb-12">

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous card"
            className="w-9 h-9 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span
            className="text-xs font-semibold tracking-widest text-[#52525b] min-w-[44px] text-center tabular-nums"
            aria-live="polite"
          >
            {DECK_CARDS[activeIndex].num} / 0{DECK_CARDS.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next card"
            className="w-9 h-9 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>

        <StudentPass />

      </div>
    </section>
  );
}

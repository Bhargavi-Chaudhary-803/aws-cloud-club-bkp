import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface DeckCard {
  id: string;
  num: string;
  stamp: string;
  title: string;
  caption: string;
  image: string;
  tabTitle: string;
  tabSub: string;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: 'workshops',
    num: '01',
    stamp: 'LHC 103 · WORKSHOP',
    title: 'Hands-on Workshops',
    caption:
      'Guided coding sessions in campus lecture halls to configure AWS environments and deploy real apps.',
    image: '/images/img3.jpg',
    tabTitle: 'Workshops',
    tabSub: 'Guided labs in campus LHC halls',
  },
  {
    id: 'speakers',
    num: '02',
    stamp: 'AWS COMMUNITY · GUEST TALK',
    title: 'Invited AWS Professionals',
    caption:
      'Learn directly from AWS Developer Advocates, Community Builders, and working cloud architects.',
    image: '/images/Pawansharmaspeaking.png',
    tabTitle: 'AWS Pros',
    tabSub: 'Advocates & Community Builders',
  },
  {
    id: 'qa',
    num: '03',
    stamp: 'HYBRID · LIVE SESSION',
    title: 'Interactive Live Demos',
    caption:
      'Ask questions live, join cloud quizzes, and explore how real-world systems scale on AWS.',
    image: '/images/img2.jpg',
    tabTitle: 'Live Q&A',
    tabSub: 'Interactive campus & hybrid talks',
  },
  {
    id: 'hackathons',
    num: '04',
    stamp: 'MUJ CHAPTER · COLLAB',
    title: 'Projects & Study Jams',
    caption:
      'Collaborate across branches on hackathons, cloud projects, and AWS certification study jams.',
    image: '/images/cloudquestimg1.png',
    tabTitle: 'Collaboration',
    tabSub: 'Hackathons & certification jams',
  },
  {
    id: 'mentorship',
    num: '05',
    stamp: 'OPEN TO ALL · ₹0',
    title: 'Mentorship & ₹0 Pass',
    caption:
      'Open to every MUJ student across all years and branches, with all workshops and sessions free.',
    image: '/images/aws-launch-event.jpeg',
    tabTitle: '₹0 Pass',
    tabSub: 'Free access across all branches',
  },
];

const TICKER_ITEMS = [
  'HANDS-ON WORKSHOPS',
  'AWS PROFESSIONALS',
  'STUDY JAMS & HACKATHONS',
  '₹0 STUDENT PASS',
  'FROM CAMPUS TO CLOUD',
];

export default function LearnAndBuildSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DECK_CARDS.length) % DECK_CARDS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length);
  };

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
            From <span className="aws-highlight font-medium text-[#111111]">campus workshops</span> and{' '}
            <span className="aws-highlight font-medium text-[#111111]">hackathons</span> to direct sessions with invited AWS professionals.
          </p>
        </motion.div>

        {/* Fanned 5-Card Real-Photo Poster Deck */}
        <div className="relative h-[370px] sm:h-[420px] md:h-[450px] flex items-center justify-center mb-6 sm:mb-8 select-none">
          {DECK_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const xStep = isMobile ? 48 : 132;
            const translateX = offset * xStep;
            const rotate = offset * (isMobile ? 5.5 : 6.5);
            const scale = isCenter ? 1 : absOffset === 1 ? 0.89 : 0.78;
            const translateY = absOffset * (isMobile ? 10 : 14);
            const zIndex = 30 - absOffset * 10;
            const opacity = absOffset > 2 ? 0 : isCenter ? 1 : absOffset === 1 ? 0.92 : 0.75;

            return (
              <motion.div
                key={card.id}
                onClick={() => setActiveIndex(idx)}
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
                style={{ zIndex }}
                className={`absolute w-[245px] sm:w-[285px] md:w-[310px] aspect-[3/4] rounded-xl overflow-hidden cursor-pointer border transition-shadow duration-300 ${
                  isCenter
                    ? 'border-black/20 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.32)]'
                    : 'border-black/15 shadow-md hover:brightness-105'
                }`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Clean poster legibility scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isCenter
                      ? 'bg-gradient-to-t from-black/85 via-black/25 to-black/15'
                      : 'bg-black/25'
                  }`}
                />

                {/* Top Poster Stamp */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm ${
                      isCenter
                        ? 'bg-white text-[#111111]'
                        : 'bg-black/60 text-white/90'
                    }`}
                  >
                    {card.num}
                  </span>
                  {isCenter && (
                    <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-white/90 bg-black/50 px-2 py-0.5 rounded-sm">
                      {card.stamp}
                    </span>
                  )}
                </div>

                {/* Bottom Card Copy */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-left transition-opacity duration-200 ${
                    isCenter ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-1 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-200 leading-relaxed">
                    {card.caption}
                  </p>
                </div>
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

          <span className="text-xs font-semibold tracking-widest text-[#52525b] min-w-[44px] text-center">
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

        {/* Print-Tape Ticker Strip */}
        <div className="bg-[#111111] text-white py-3 mb-10 sm:mb-12 overflow-hidden border-y border-black">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap w-max"
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-7 px-3.5">
                {TICKER_ITEMS.map((item, i) => (
                  <span
                    key={`${dup}-${i}`}
                    className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase flex items-center gap-7"
                  >
                    <span className={i % 2 === 1 ? 'text-[#b784ff]' : 'text-white'}>
                      {item}
                    </span>
                    <span className="text-white/30">/</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Clean 4-Column Editorial Index (No Box Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-10">
          {[0, 1, 3, 4].map((cardIdx, colIdx) => {
            const card = DECK_CARDS[cardIdx];
            const isActive = activeIndex === cardIdx;
            const displayNum = `0${colIdx + 1}`;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIndex(cardIdx)}
                className={`text-left pt-4 pb-2 border-t-2 transition-colors duration-200 cursor-pointer group ${
                  isActive
                    ? 'border-[#9b5cff]'
                    : 'border-black/15 hover:border-black/50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#111111] group-hover:text-[#9b5cff] transition-colors">
                    {card.tabTitle}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isActive ? 'text-[#9b5cff]' : 'text-[#71717a]'
                    }`}
                  >
                    {displayNum}
                  </span>
                </div>
                <p className="text-xs text-[#5f5f5f] leading-relaxed">
                  {card.tabSub}
                </p>
              </button>
            );
          })}
        </div>

        {/* Warm Cream Student Member Pass Strip */}
        <div className="rounded-xl bg-[#f5f3ef] border border-black/10 px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-[#52525b] text-center sm:text-left">
            <strong className="text-[#111111]">₹0 Student Member Pass:</strong> open to all enrolled students at Manipal University Jaipur across every year and branch.
          </div>
          <a
            href="#events"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] text-white text-xs sm:text-sm font-bold hover:bg-[#9b5cff] transition-colors shrink-0"
          >
            <span>Explore Events</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

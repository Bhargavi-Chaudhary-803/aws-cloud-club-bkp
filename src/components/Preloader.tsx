import { memo, useEffect, useState, useRef, type MutableRefObject } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LaserLogoBuild from './LaserLogoBuild';

const TITLE_PHRASE = 'AWS STUDENT BUILDER GROUP';
const SUBTITLE_PHRASE = 'MANIPAL UNIVERSITY JAIPUR';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const JUMBLE_COLORS = ['#B784FF', '#FAF8F5', '#9B5CFF', '#FFFFFF', '#D8B4FE'];
const LOCKED_COLOR = '#FAF8F5';
const MOBILE_QUERY = '(max-width: 767px), (pointer: coarse)';

const TITLE_START = 2200;
const TITLE_DURATION = 1800;
const SUB_START = 2700;
const SUB_DURATION = 1400;
// The text is invisible until 2.1s, so there is no point scrambling before this
const SCRAMBLE_FROM = 2100;

const pick = <T,>(list: ArrayLike<T>) => list[Math.floor(Math.random() * list.length)];

type LetterStyle = { base: string; jumble: string; locked: string; justLocked: string };

const TITLE_STYLE: LetterStyle = {
  base: 'inline-block font-bold transition-colors duration-100',
  jumble: 'drop-shadow-[0_0_8px_rgba(183,132,255,0.7)]',
  locked: 'drop-shadow-[0_0_10px_rgba(250,248,245,0.35)]',
  justLocked: 'drop-shadow-[0_0_16px_#b784ff]',
};

const SUB_STYLE: LetterStyle = {
  base: 'inline-block font-semibold transition-colors duration-100',
  jumble: 'drop-shadow-[0_0_6px_rgba(183,132,255,0.5)]',
  locked: 'drop-shadow-[0_0_8px_rgba(250,248,245,0.3)]',
  justLocked: 'drop-shadow-[0_0_14px_#b784ff]',
};

// No filters or colour transitions on phones: they repaint every letter on every change
const LITE_STYLE: LetterStyle = { base: 'inline-block', jumble: '', locked: '', justLocked: '' };

type LetterRefs = MutableRefObject<(HTMLSpanElement | null)[]>;

// Rendered once. The animation loop edits these spans directly, without React re-renders.
const ScrambleWords = memo(function ScrambleWords({
  phrase,
  refs,
  style,
  lite,
}: {
  phrase: string;
  refs: LetterRefs;
  style: LetterStyle;
  lite: boolean;
}) {
  const [initial] = useState(() =>
    phrase.split('').map(() => ({ char: pick(GLYPHS), color: pick(JUMBLE_COLORS) }))
  );
  let index = 0;

  return (
    <>
      {phrase.split(' ').map((word, wIdx) => {
        const start = index;
        index += word.length + 1;
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {word.split('').map((target, cIdx) => {
              const i = start + cIdx;
              const glyph = (
                <span
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  style={{ color: initial[i].color }}
                  className={`${style.base} ${style.jumble} ${lite ? 'absolute inset-0 text-center' : ''}`}
                >
                  {initial[i].char}
                </span>
              );
              if (!lite) return <span key={cIdx} className="contents">{glyph}</span>;
              // The hidden real letter reserves the width, so the layout never shifts
              return (
                <span key={cIdx} className="relative inline-block">
                  <span className="invisible">{target}</span>
                  {glyph}
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
});

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [lite] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [titleDone, setTitleDone] = useState(false);

  const titleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (isExiting) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isExiting]);

  // Fade out, then unmount and notify the parent exactly once
  useEffect(() => {
    if (!isExiting) return;
    const timer = setTimeout(() => {
      setIsVisible(false);
      onCompleteRef.current();
    }, 1000);
    return () => clearTimeout(timer);
  }, [isExiting]);

  useEffect(() => {
    const letterStyle = (s: LetterStyle) => (lite ? LITE_STYLE : s);
    const textInterval = lite ? 60 : 0;
    const colorInterval = lite ? 120 : 60;

    let frame = 0;
    let endTimer: ReturnType<typeof setTimeout>;
    let lastText = 0;
    let lastColor = 0;
    const locked = { title: 0, sub: 0 };

    const update = (
      key: 'title' | 'sub',
      phrase: string,
      els: (HTMLSpanElement | null)[],
      style: LetterStyle,
      resolved: number,
      flipColors: boolean
    ) => {
      const previous = locked[key];
      // Lock newly resolved letters once
      for (let i = Math.max(previous - 1, 0); i < resolved; i++) {
        const el = els[i];
        if (!el) continue;
        el.textContent = phrase[i];
        el.style.color = LOCKED_COLOR;
        const glow = i === resolved - 1 ? style.justLocked : style.locked;
        el.className = `${style.base} ${glow} ${lite ? 'absolute inset-0 text-center' : ''}`;
      }
      locked[key] = resolved;
      // Scramble only the letters still unresolved
      for (let i = resolved; i < phrase.length; i++) {
        const el = els[i];
        if (!el) continue;
        el.textContent = pick(GLYPHS);
        if (flipColors) el.style.color = pick(JUMBLE_COLORS);
      }
    };

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const finished = elapsed >= Math.max(TITLE_START + TITLE_DURATION, SUB_START + SUB_DURATION);

      if (finished || (elapsed >= SCRAMBLE_FROM && now - lastText >= textInterval)) {
        lastText = now;
        const flipColors = now - lastColor > colorInterval;
        if (flipColors) lastColor = now;

        const progress = (start: number, duration: number, total: number) =>
          Math.floor(Math.max(0, Math.min((elapsed - start) / duration, 1)) * total);

        update('title', TITLE_PHRASE, titleRefs.current, letterStyle(TITLE_STYLE),
          progress(TITLE_START, TITLE_DURATION, TITLE_PHRASE.length), flipColors);
        update('sub', SUBTITLE_PHRASE, subRefs.current, letterStyle(SUB_STYLE),
          progress(SUB_START, SUB_DURATION, SUBTITLE_PHRASE.length), flipColors);
      }

      if (finished) {
        setTitleDone(true);
        endTimer = setTimeout(() => setIsExiting(true), 900);
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    // Fallback in case animation frames stall
    const safetyTimer = setTimeout(() => setIsExiting(true), 6000);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(endTimer);
      clearTimeout(safetyTimer);
    };
  }, [lite]);

  const glowPosition =
    'absolute top-[38%] md:top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[600px] aspect-[4/3] pointer-events-none';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="decipher-preloader"
          // Pure cross-fade: no scale or blur, so every element stays pixel-aligned
          // with the hero section that is revealed underneath.
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] h-[100dvh] min-h-[850px] w-full select-none overflow-hidden bg-[#08040F] pointer-events-none"
        >
          <div className="absolute inset-0 bg-radial from-[#9b5cff]/20 via-[#08040F] to-[#05020a] pointer-events-none" />

          {/* BACKGROUND GLOW: a static gradient on phones, since large blurs are costly */}
          {lite ? (
            <div
              className={glowPosition}
              style={{ background: 'radial-gradient(closest-side, rgba(155,92,255,0.14), transparent)' }}
            />
          ) : (
            <motion.div
              animate={{ scale: [0.95, 1.25, 0.95], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className={`${glowPosition} bg-gradient-to-tr from-[#9b5cff]/25 via-[#b784ff]/15 to-transparent rounded-full blur-3xl`}
            />
          )}

          <div className="absolute top-[38%] md:top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl flex flex-col items-center justify-center text-center z-10 px-4 sm:px-8">
            {/* Chip logo: built pixel by pixel by a laser, then slides up as the title deciphers */}
            <motion.div
              initial={{ scale: 1.35, y: 80 }}
              animate={{ scale: [1.35, 1.35, 1.0], y: [80, 80, 0] }}
              transition={{ times: [0, 0.65, 1.0], duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-24 sm:w-32 md:w-40 lg:w-48 aspect-square mb-6 sm:mb-8 mx-auto flex items-center justify-center overflow-visible origin-center shrink-0"
            >
              <LaserLogoBuild className="h-full w-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center w-full"
            >
              <h1
                aria-label={TITLE_PHRASE}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight flex flex-wrap items-center justify-center gap-x-[0.35em] gap-y-3 sm:gap-y-4 leading-normal w-full max-w-[90vw]"
              >
                <ScrambleWords phrase={TITLE_PHRASE} refs={titleRefs} style={lite ? LITE_STYLE : TITLE_STYLE} lite={lite} />
              </h1>

              <h2
                aria-label={SUBTITLE_PHRASE}
                className="mt-3 sm:mt-4 text-xs sm:text-[13px] md:text-sm lg:text-base font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] flex flex-wrap items-center justify-center gap-x-[0.8em] gap-y-2 sm:gap-y-3 leading-normal w-full max-w-[90vw] text-center"
              >
                <ScrambleWords phrase={SUBTITLE_PHRASE} refs={subRefs} style={lite ? LITE_STYLE : SUB_STYLE} lite={lite} />
              </h2>

              <div className="mt-5 sm:mt-6 flex items-center justify-center w-full">
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: titleDone ? 1 : 0.4, opacity: titleDone ? 0.75 : 0.25 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  className="w-32 sm:w-80 h-[1.5px] bg-gradient-to-r from-transparent via-[#9b5cff] to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

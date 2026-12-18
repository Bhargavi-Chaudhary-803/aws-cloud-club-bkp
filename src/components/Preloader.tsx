import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LaserLogoBuild from './LaserLogoBuild';

const TITLE_WORDS = ['AWS', 'STUDENT', 'BUILDER', 'GROUP'];
const TITLE_PHRASE = 'AWS STUDENT BUILDER GROUP';
const SUBTITLE_WORDS = ['MANIPAL', 'UNIVERSITY', 'JAIPUR'];
const SUBTITLE_PHRASE = 'MANIPAL UNIVERSITY JAIPUR';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const JUMBLE_COLORS = [
  '#B784FF', '#FAF8F5', '#9B5CFF', '#FFFFFF', '#D8B4FE',
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const [titleResolvedCount, setTitleResolvedCount] = useState<number>(0);
  const [titleDisplayChars, setTitleDisplayChars] = useState<string[]>(() =>
    TITLE_PHRASE.split('').map((char) => (char === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
  );
  const [titleColors, setTitleColors] = useState<string[]>(() =>
    TITLE_PHRASE.split('').map(() => JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)])
  );

  const [subResolvedCount, setSubResolvedCount] = useState<number>(0);
  const [subDisplayChars, setSubDisplayChars] = useState<string[]>(() =>
    SUBTITLE_PHRASE.split('').map((char) => (char === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
  );
  const [subColors, setSubColors] = useState<string[]>(() =>
    SUBTITLE_PHRASE.split('').map(() => JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)])
  );

  const animFrameRef = useRef<number | null>(null);
  const lastColorFlipRef = useRef<number>(0);

  const handleEnd = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 1000);
  };

  useEffect(() => {
    if (!isExiting) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isExiting]);

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 6000); 
    }, 6000);
    return () => clearTimeout(safetyTimer);
  }, []);

  useEffect(() => {
    const titleTotal = TITLE_PHRASE.length;
    const subTotal = SUBTITLE_PHRASE.length;

    const titleStart = 2200; 
    const titleDuration = 1800; 
    const subStart = 2700; 
    const subDuration = 1400; 

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const shouldFlipColors = now - lastColorFlipRef.current > 60;
      if (shouldFlipColors) lastColorFlipRef.current = now;

      if (elapsed < titleStart) {
        setTitleDisplayChars((prev) =>
          prev.map((_, i) => TITLE_PHRASE[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
        );
        if (shouldFlipColors) setTitleColors(TITLE_PHRASE.split('').map(() => JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)]));
      } else {
        const titleProgress = Math.min((elapsed - titleStart) / titleDuration, 1);
        const resolved = Math.floor(titleProgress * titleTotal);
        setTitleResolvedCount(resolved);
        setTitleDisplayChars(() =>
          TITLE_PHRASE.split('').map((targetChar, idx) => {
            if (targetChar === ' ') return ' ';
            if (idx < resolved) return targetChar; 
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; 
          })
        );
        if (shouldFlipColors) {
          setTitleColors((prev) =>
            prev.map((color, idx) => idx < resolved ? '#FAF8F5' : JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)])
          );
        }
      }

      if (elapsed < subStart) {
        setSubDisplayChars((prev) =>
          prev.map((_, i) => SUBTITLE_PHRASE[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
        );
        if (shouldFlipColors) setSubColors(SUBTITLE_PHRASE.split('').map(() => JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)]));
      } else {
        const subProgress = Math.min((elapsed - subStart) / subDuration, 1);
        const resolved = Math.floor(subProgress * subTotal);
        setSubResolvedCount(resolved);
        setSubDisplayChars(() =>
          SUBTITLE_PHRASE.split('').map((targetChar, idx) => {
            if (targetChar === ' ') return ' ';
            if (idx < resolved) return targetChar; 
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
        );
        if (shouldFlipColors) {
          setSubColors((prev) =>
            prev.map((color, idx) => idx < resolved ? '#FAF8F5' : JUMBLE_COLORS[Math.floor(Math.random() * JUMBLE_COLORS.length)])
          );
        }
      }

      const allFinished = elapsed >= titleStart + titleDuration && elapsed >= subStart + subDuration;
      if (!allFinished) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        setTitleResolvedCount(titleTotal);
        setTitleDisplayChars(TITLE_PHRASE.split(''));
        setTitleColors(TITLE_PHRASE.split('').map(() => '#FAF8F5'));
        setSubResolvedCount(subTotal);
        setSubDisplayChars(SUBTITLE_PHRASE.split(''));
        setSubColors(SUBTITLE_PHRASE.split('').map(() => '#FAF8F5'));

        setTimeout(() => {
          handleEnd();
        }, 900);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  let titleCharPtr = 0;
  const renderedTitleWords = TITLE_WORDS.map((word) => {
    const startIndex = titleCharPtr;
    const chars = titleDisplayChars.slice(startIndex, startIndex + word.length);
    const colors = titleColors.slice(startIndex, startIndex + word.length);
    titleCharPtr += word.length + 1; 
    return { word, chars, colors, startIndex };
  });

  let subCharPtr = 0;
  const renderedSubWords = SUBTITLE_WORDS.map((word) => {
    const startIndex = subCharPtr;
    const chars = subDisplayChars.slice(startIndex, startIndex + word.length);
    const colors = subColors.slice(startIndex, startIndex + word.length);
    subCharPtr += word.length + 1;
    return { word, chars, colors, startIndex };
  });

  return (
    <AnimatePresence onExitComplete={onComplete}>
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

          {/* BACKGROUND GLOW - Shifted up */}
          <motion.div
            animate={{
              scale: [0.95, 1.25, 0.95],
              opacity: [0.25, 0.45, 0.25],
            }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[38%] md:top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[600px] aspect-[4/3] bg-gradient-to-tr from-[#9b5cff]/25 via-[#b784ff]/15 to-transparent rounded-full blur-[80px] sm:blur-3xl pointer-events-none"
          />

          {/* EXACT MATHEMATICAL CENTER - Shifted up */}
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight flex flex-wrap items-center justify-center gap-x-[0.35em] gap-y-3 sm:gap-y-4 leading-normal w-full max-w-[90vw]">
                {renderedTitleWords.map((wordObj, wIdx) => (
                  <span key={wIdx} className="inline-block whitespace-nowrap">
                    {wordObj.chars.map((char, cIdx) => {
                      const globalIdx = wordObj.startIndex + cIdx;
                      const isLocked = globalIdx < titleResolvedCount;
                      const isJustLocked = globalIdx === titleResolvedCount - 1;
                      const currentColor = wordObj.colors[cIdx] || '#FAF8F5';
                      return (
                        <span key={cIdx} style={{ color: isLocked ? '#FAF8F5' : currentColor }}
                          className={`inline-block font-bold transition-colors duration-100 ${
                            isLocked ? isJustLocked ? 'drop-shadow-[0_0_16px_#b784ff]' : 'drop-shadow-[0_0_10px_rgba(250,248,245,0.35)]' : 'drop-shadow-[0_0_8px_rgba(183,132,255,0.7)]'
                          }`}
                        >
                          {char === ' ' ? '\u00A0' : char}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h1>

              <h2 className="mt-3 sm:mt-4 text-xs sm:text-[13px] md:text-sm lg:text-base font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] flex flex-wrap items-center justify-center gap-x-[0.8em] gap-y-2 sm:gap-y-3 leading-normal w-full max-w-[90vw] text-center">
                {renderedSubWords.map((wordObj, wIdx) => (
                  <span key={wIdx} className="inline-block whitespace-nowrap">
                    {wordObj.chars.map((char, cIdx) => {
                      const globalIdx = wordObj.startIndex + cIdx;
                      const isLocked = globalIdx < subResolvedCount;
                      const isJustLocked = globalIdx === subResolvedCount - 1;
                      const currentColor = wordObj.colors[cIdx] || '#FAF8F5';
                      return (
                        <span key={cIdx} style={{ color: isLocked ? '#FAF8F5' : currentColor }}
                          className={`inline-block font-semibold transition-colors duration-100 ${
                            isLocked ? isJustLocked ? 'drop-shadow-[0_0_14px_#b784ff]' : 'drop-shadow-[0_0_8px_rgba(250,248,245,0.3)]' : 'drop-shadow-[0_0_6px_rgba(183,132,255,0.5)]'
                          }`}
                        >
                          {char === ' ' ? '\u00A0' : char}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h2>

              <div className="mt-5 sm:mt-6 flex items-center justify-center w-full">
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: titleResolvedCount >= TITLE_PHRASE.length ? 1 : 0.4, opacity: titleResolvedCount >= TITLE_PHRASE.length ? 0.75 : 0.25 }}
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
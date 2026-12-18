import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import { ArrowLeft, ArrowUpRight, Home } from 'lucide-react';

const CLOUD_PATH =
  'M124.625519,366.367706 C90.049614,323.323853 113.159302,258.476105 166.787689,247.171188 C174.381729,245.570358 174.381714,245.570358 175.179276,237.827911 C178.830551,202.382675 220.192154,182.180435 250.478439,201.059662 C252.854919,202.541046 255.165329,204.128433 257.736664,205.817825 C259.788757,201.881851 261.597931,198.172379 263.615417,194.579865 C280.509094,164.497345 306.033051,146.140198 339.944366,140.475937 C393.607391,131.512527 444.557404,165.049271 458.904541,216.262772 C461.129272,224.204178 461.859100,232.595398 462.866608,240.829208 C463.198792,243.543945 464.048950,244.879776 466.546234,245.921234 C494.206421,257.456512 511.231476,277.907837 516.430725,307.453430 C520.763489,332.075317 513.782776,353.913086 497.962860,373.050385 C497.294617,373.858734 496.239563,374.347382 494.525024,374.318390 C495.113800,373.331757 495.578766,372.240906 496.309082,371.373444 C531.494324,329.583557 515.994202,268.086517 465.081451,247.862701 C461.944519,246.616653 460.886200,244.909805 460.723694,241.617249 C459.387543,214.544754 449.447723,191.098404 430.281799,171.839783 C378.627167,119.935379 289.817474,137.135651 261.209564,204.502716 C260.577057,205.992172 259.898468,207.462021 258.940887,209.617386 C257.030487,208.314316 255.549530,207.395630 254.166702,206.347473 C227.581207,186.196732 190.805511,197.117828 179.823349,228.597870 C178.308716,232.939499 177.317780,237.715057 177.358414,242.278381 C177.400314,246.983566 175.345520,248.196182 171.390976,248.792679 C157.149292,250.940765 144.719086,257.037476 134.166183,266.787872 C120.255821,279.640381 112.350319,295.447876 110.776390,314.464691 C107.809517,350.311707 129.849503,374.561401 154.477051,386.554077 C173.295471,395.717957 193.005753,401.246185 213.978790,402.049530 C214.893066,402.084564 215.795242,402.436096 217.466431,402.811798 C216.400726,403.614441 215.949707,404.248718 215.528259,404.229614 C182.613403,402.739777 152.613174,393.671204 128.125992,370.406128 C126.925354,369.265442 125.930725,367.907867 124.625519,366.367706 Z';

const SMILE_PATH =
  'M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z';

const GLYPHS = '0123456789';
const JUMBLE_COLORS = ['#b784ff', '#9b5cff', '#d8b4fe', '#c084fc'];

const TICKER_ITEMS = [
  '404 PAGE NOT FOUND',
  'RESOURCE MISSING',
  'CHECK THE URL',
  'BACK TO HOME',
];

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Same scramble-then-lock effect the preloader uses
function useDecipher(target: string, startDelay: number, duration: number, skip: boolean) {
  const [chars, setChars] = useState<string[]>(() =>
    skip ? target.split('') : target.split('').map(randomGlyph)
  );
  const [resolved, setResolved] = useState(skip ? target.length : 0);

  useEffect(() => {
    if (skip) {
      setChars(target.split(''));
      setResolved(target.length);
      return;
    }
    let raf = 0;
    let last = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const elapsed = now - t0;
      if (elapsed >= startDelay + duration) {
        setResolved(target.length);
        setChars(target.split(''));
        return;
      }
      if (now - last > 50) {
        last = now;
        const progress = Math.min(Math.max((elapsed - startDelay) / duration, 0), 1);
        const r = Math.floor(progress * target.length);
        setResolved(r);
        setChars(target.split('').map((c, i) => (i < r ? c : randomGlyph())));
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, startDelay, duration, skip]);

  return { chars, resolved };
}

function Digit({ char, locked, index }: { char: string; locked: boolean; index: number }) {
  const color = locked ? '#111111' : JUMBLE_COLORS[(index + char.charCodeAt(0)) % JUMBLE_COLORS.length];
  return (
    <span
      style={{ color }}
      className={`inline-block w-[0.62em] text-center tabular-nums transition-colors duration-100 ${
        locked ? '' : 'drop-shadow-[0_0_10px_rgba(183,132,255,0.6)]'
      }`}
    >
      {char}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Intro: the request is traced hop by hop through the "cloud" and     */
/* dies at the last one. Then the dark panel wipes away upward.        */
/* ------------------------------------------------------------------ */

type Hop = { label: string; ms: string; status: string; ok: boolean };

const HOP_INTERVAL = 380;

function TraceSequence({ path, onDone }: { path: string; onDone: () => void }) {
  const hops: Hop[] = [
    { label: 'edge location', ms: '12 ms', status: 'OK', ok: true },
    { label: 'dns lookup', ms: '31 ms', status: 'OK', ok: true },
    { label: 'cdn cache', ms: '48 ms', status: 'MISS', ok: true },
    { label: 'bucket lookup', ms: '--', status: 'NoSuchKey', ok: false },
  ];

  const [shown, setShown] = useState(0);
  const failed = shown >= hops.length;

  useEffect(() => {
    if (shown < hops.length) {
      const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 450 : HOP_INTERVAL);
      return () => clearTimeout(t);
    }
    // Hold on the failure for a beat, then hand over
    const t = setTimeout(onDone, 750);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return (
    <motion.div
      role="status"
      aria-label="Tracing the request for this page"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
      className="absolute inset-0 z-30 bg-[#111111] text-white flex items-center justify-center px-4 cursor-pointer"
    >
      <motion.div
        animate={failed ? { x: [0, -7, 6, -4, 2, 0] } : { x: 0 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
        className="w-full max-w-md font-mono text-[12px] sm:text-sm leading-7"
      >
        <p className="text-white/50 break-all">
          <span className="text-[#b784ff]">$</span> trace {path}
        </p>

        {hops.slice(0, shown).map((hop, i) => (
          <motion.p
            key={hop.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-baseline gap-3"
          >
            <span className="text-white/30 tabular-nums">{i + 1}</span>
            <span className={hop.ok ? 'text-white' : 'text-[#b784ff]'}>{hop.label}</span>
            <span className="flex-1 border-b border-dotted border-white/20 translate-y-[-4px]" />
            <span className="text-white/40 tabular-nums">{hop.ms}</span>
            <span className={`w-20 text-right ${hop.ok ? 'text-white/70' : 'text-[#b784ff] font-bold'}`}>
              {hop.status}
            </span>
          </motion.p>
        ))}

        {/* Progress rail: fills per hop, turns solid purple on failure */}
        <div className="mt-5 h-[3px] w-full bg-white/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-[#b784ff]"
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(shown / hops.length, 1) * 100}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
        <p className="mt-3 text-[11px] text-white/35">Tap anywhere to skip</p>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Content: staggered reveal, cloud follows the pointer                */
/* ------------------------------------------------------------------ */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function NotFoundContent({
  pathname,
  reduceMotion,
  onGoBack,
}: {
  pathname: string;
  reduceMotion: boolean;
  onGoBack: () => void;
}) {
  // The Amazon smile starts flipped into a frown and turns back on hover
  const [smiling, setSmiling] = useState(false);
  const { chars, resolved } = useDecipher('44', 150, 1000, reduceMotion);

  // Pointer parallax: the cloud drifts toward the cursor, the digits lean away
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 14, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 90, damping: 14, mass: 0.6 });
  const cloudX = useTransform(sx, (v) => v * 26);
  const cloudY = useTransform(sy, (v) => v * 18);
  const cloudRotate = useTransform(sx, (v) => v * 5);
  const digitX = useTransform(sx, (v) => v * -8);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduceMotion || e.pointerType === 'touch') return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    },
    [px, py, reduceMotion]
  );

  const onPointerLeave = useCallback(() => {
    px.set(0);
    py.set(0);
  }, [px, py]);

  const stageRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={stageRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      variants={container}
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col items-center text-center"
    >
      {/* 4 [cloud] 4 */}
      <motion.div
        variants={rise}
        onMouseEnter={() => setSmiling(true)}
        onMouseLeave={() => setSmiling(false)}
        role="img"
        aria-label="404"
        style={{ fontSize: 'clamp(4.5rem, 20vh, 10rem)' }}
        className="flex items-center justify-center gap-1 sm:gap-3 leading-none font-bold tracking-[-0.06em] cursor-pointer select-none"
      >
        <motion.span style={{ x: reduceMotion ? 0 : digitX }} className="inline-flex">
          <Digit char={chars[0]} locked={resolved > 0} index={0} />
        </motion.span>

        <motion.div style={reduceMotion ? undefined : { x: cloudX, y: cloudY, rotate: cloudRotate }}>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#9b5cff]/15 rounded-full blur-2xl pointer-events-none" />
            <svg
              viewBox="90 120 450 310"
              className="relative h-[0.8em] w-auto overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d={CLOUD_PATH}
                stroke="#111111"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.g
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
              >
                <g
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: smiling ? 'scaleY(1)' : 'scaleY(-1)',
                    transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <path d={SMILE_PATH} transform="translate(200, 160) scale(1.75)" fill="#9b5cff" />
                </g>
              </motion.g>
            </svg>
          </motion.div>
        </motion.div>

        <motion.span style={{ x: reduceMotion ? 0 : digitX }} className="inline-flex">
          <Digit char={chars[1]} locked={resolved > 1} index={1} />
        </motion.span>
      </motion.div>

      <motion.h1
        variants={rise}
        className="mt-4 text-2xl sm:text-4xl font-semibold tracking-[-0.045em] leading-tight text-[#111111]"
      >
        This page isn&apos;t in <span className="text-[#9b5cff]">our cloud</span>
      </motion.h1>

      <motion.p variants={rise} className="mt-2 text-sm sm:text-base text-[#5f5f5f] leading-relaxed max-w-md">
        Nothing lives at <span className="font-mono text-[#111111] break-all">{pathname}</span>. It may have
        moved, or the link is mistyped.
      </motion.p>

      {/* Actions */}
      <motion.div
        variants={rise}
        className="mt-6 flex flex-col sm:flex-row w-full sm:w-auto justify-center gap-3 sm:gap-4"
      >
        <Link
          to="/"
          className="group relative overflow-hidden w-full sm:w-auto px-7 py-3 rounded-xl bg-[#111111] text-white font-bold text-sm shadow-md transition-all duration-300 hover:text-white hover:shadow-[0_8px_30px_rgba(155,92,255,0.3)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ef]"
        >
          <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-25 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
          <Home className="relative z-10 w-4 h-4 text-[#b784ff]" />
          <span className="relative z-10">Back to home</span>
        </Link>

        <button
          type="button"
          onClick={onGoBack}
          className="w-full sm:w-auto px-7 py-3 rounded-xl bg-white/80 hover:bg-white text-[#111111] font-semibold text-sm border border-black/10 hover:border-[#9b5cff]/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ef]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go back</span>
        </button>
      </motion.div>

      {/* Where to next: same top-ruled index as the Learn & Build section */}
      <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-xl text-left">
        {[
          { title: 'Latest event', sub: 'Cloud Quest recap and photos', to: '/event/3' },
          {
            title: 'Meetup',
            sub: 'RSVP for upcoming sessions',
            href: 'https://www.meetup.com/aws-cloud-club-at-manipal-university-jaipur/',
          },
          { title: 'Instagram', sub: 'Stories from campus', href: 'https://www.instagram.com/awssbg_muj/' },
        ].map((item) => {
          const inner = (
            <>
              <span className="flex items-center justify-between gap-2 text-sm sm:text-base font-bold tracking-tight text-[#111111] group-hover:text-[#9b5cff] transition-colors">
                {item.title}
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="hidden sm:block mt-1 text-xs text-[#5f5f5f] leading-relaxed">{item.sub}</span>
            </>
          );
          const cls =
            'group block pt-3 pb-1 border-t-2 border-black/15 hover:border-[#9b5cff] transition-colors duration-200';
          return (
            <motion.div key={item.title} variants={rise}>
              {item.to ? (
                <Link to={item.to} className={cls}>
                  {inner}
                </Link>
              ) : (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = !!useReducedMotion();

  // Trace intro plays once per mount; skipped entirely for reduced motion
  const [tracing, setTracing] = useState(!reduceMotion);
  const finishTrace = useCallback(() => setTracing(false), []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page Not Found (404) | AWS Student Builder Group MUJ';

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      const created = !el;
      const previous = el?.getAttribute('content') ?? null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
      return () => {
        if (created) el?.remove();
        else if (previous !== null) el?.setAttribute('content', previous);
      };
    };

    const restoreDescription = setMeta(
      'description',
      'This page could not be found. Go back to the AWS Student Builder Group MUJ homepage for events, the team, and cloud workshops at Manipal University Jaipur.'
    );
    // Keep 404 URLs out of search results
    const restoreRobots = setMeta('robots', 'noindex, follow');

    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
      restoreDescription();
      restoreRobots();
    };
  }, []);

  const handleGoBack = () => {
    // If the user landed here directly there is no history to go back to
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <main className="relative min-h-[100dvh] pt-16 bg-[#f5f3ef] text-[#111111] aws-grid-bg overflow-hidden flex flex-col">
      {/* STAGE */}
      <div className="relative flex-1 flex items-center justify-center">
        {/* Ambient glow, same family as the hero */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.16, 0.28, 0.16] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[440px] rounded-full bg-gradient-to-tr from-[#9b5cff] via-[#c084fc] to-[#fde68a] blur-[130px]"
            style={{ opacity: 0.2 }}
          />
        </div>

        {/* Content mounts the moment the trace starts wiping away, so the
            digits decipher and the cloud draws as the panel lifts off. */}
        {!tracing && (
          <NotFoundContent pathname={pathname} reduceMotion={reduceMotion} onGoBack={handleGoBack} />
        )}

        <AnimatePresence>
          {tracing && <TraceSequence key="trace" path={pathname} onDone={finishTrace} />}
        </AnimatePresence>
      </div>

      {/* Print-tape ticker, same strip as the Learn & Build section */}
      <div className="bg-[#111111] text-white py-2.5 overflow-hidden border-y border-black" aria-hidden="true">
        <motion.div
          animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap w-max"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 px-3.5">
              {TICKER_ITEMS.map((item, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase flex items-center gap-7"
                >
                  <span className={i % 2 === 1 ? 'text-[#b784ff]' : 'text-white'}>{item}</span>
                  <span className="text-white/30">/</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}

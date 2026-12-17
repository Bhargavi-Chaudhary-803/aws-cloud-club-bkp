import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';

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

// Service nodes drifting at the edges. "offline" ones are the missing links.
const NODES = [
  { icon: '/aws/lambda.svg', name: 'Lambda', x: 10, y: 20, offline: false, delay: 0 },
  { icon: '/aws/s3.svg', name: 'S3', x: 5, y: 48, offline: true, delay: 0.8 },
  { icon: '/aws/ec2.svg', name: 'EC2', x: 12, y: 76, offline: false, delay: 1.6 },
  { icon: '/aws/dynamodb.svg', name: 'DynamoDB', x: 90, y: 20, offline: false, delay: 0.4 },
  { icon: '/aws/cloudfront.svg', name: 'CloudFront', x: 95, y: 48, offline: true, delay: 1.2 },
  { icon: '/aws/route53.svg', name: 'Route 53', x: 88, y: 76, offline: false, delay: 2 },
];

// Chains of connected nodes (indexes into NODES)
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [3, 4],
  [4, 5],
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

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = !!useReducedMotion();

  // The Amazon smile starts flipped into a frown and turns back on hover
  const [smiling, setSmiling] = useState(false);
  const { chars, resolved } = useDecipher('44', 300, 1100, reduceMotion);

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

        {/* Constellation of AWS services, with two links gone dark */}
        <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {LINKS.map(([a, b]) => {
              const broken = NODES[a].offline || NODES[b].offline;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={NODES[a].x}
                  y1={NODES[a].y}
                  x2={NODES[b].x}
                  y2={NODES[b].y}
                  stroke={broken ? 'rgba(17,17,17,0.22)' : 'rgba(155,92,255,0.55)'}
                  strokeWidth="1.4"
                  strokeDasharray={broken ? '5 6' : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {NODES.map((n) => (
            <div
              key={n.name}
              className="absolute"
              style={{ left: `${n.x}%`, top: `${n.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 5 + n.delay, repeat: Infinity, ease: 'easeInOut', delay: n.delay }}
                className={`p-2 rounded-xl bg-white border shadow-xs ${
                  n.offline
                    ? 'border-black/10 opacity-50 grayscale'
                    : 'border-[#9b5cff]/40 shadow-[0_6px_20px_rgba(155,92,255,0.16)]'
                }`}
              >
                <img src={n.icon} alt="" draggable={false} className="w-7 h-7 object-contain" />
              </motion.div>
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col items-center text-center">
          {/* 4 [cloud] 4 */}
          <div
            onMouseEnter={() => setSmiling(true)}
            onMouseLeave={() => setSmiling(false)}
            role="img"
            aria-label="404"
            className="flex items-center justify-center gap-1 sm:gap-3 text-[5.5rem] sm:text-[8rem] leading-none font-bold tracking-[-0.06em] cursor-pointer select-none"
          >
            <Digit char={chars[0]} locked={resolved > 0} index={0} />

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
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.g
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1.1 }}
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

            <Digit char={chars[1]} locked={resolved > 1} index={1} />
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h1 className="mt-4 text-2xl sm:text-4xl font-semibold tracking-[-0.045em] leading-tight text-[#111111]">
              This page isn&apos;t in our cloud
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#5f5f5f] leading-relaxed max-w-sm">
              The link may be mistyped, or the page was moved or removed.
            </p>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row w-full sm:w-auto justify-center gap-3 sm:gap-4">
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
                onClick={handleGoBack}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-white/80 hover:bg-white text-[#111111] font-semibold text-sm border border-black/10 hover:border-[#9b5cff]/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ef]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go back</span>
              </button>
            </div>

            {/* Failed path */}
            <p className="mt-5 max-w-full inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 text-[11px] sm:text-xs text-[#666666]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9b5cff] shrink-0" />
              <span className="font-mono text-[#111111] truncate max-w-[60vw] sm:max-w-sm">{pathname}</span>
            </p>
          </motion.div>
        </div>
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

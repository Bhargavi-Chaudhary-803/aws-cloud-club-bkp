import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Home } from 'lucide-react';

const CLOUD_PATH =
  'M124.625519,366.367706 C90.049614,323.323853 113.159302,258.476105 166.787689,247.171188 C174.381729,245.570358 174.381714,245.570358 175.179276,237.827911 C178.830551,202.382675 220.192154,182.180435 250.478439,201.059662 C252.854919,202.541046 255.165329,204.128433 257.736664,205.817825 C259.788757,201.881851 261.597931,198.172379 263.615417,194.579865 C280.509094,164.497345 306.033051,146.140198 339.944366,140.475937 C393.607391,131.512527 444.557404,165.049271 458.904541,216.262772 C461.129272,224.204178 461.859100,232.595398 462.866608,240.829208 C463.198792,243.543945 464.048950,244.879776 466.546234,245.921234 C494.206421,257.456512 511.231476,277.907837 516.430725,307.453430 C520.763489,332.075317 513.782776,353.913086 497.962860,373.050385 C497.294617,373.858734 496.239563,374.347382 494.525024,374.318390 C495.113800,373.331757 495.578766,372.240906 496.309082,371.373444 C531.494324,329.583557 515.994202,268.086517 465.081451,247.862701 C461.944519,246.616653 460.886200,244.909805 460.723694,241.617249 C459.387543,214.544754 449.447723,191.098404 430.281799,171.839783 C378.627167,119.935379 289.817474,137.135651 261.209564,204.502716 C260.577057,205.992172 259.898468,207.462021 258.940887,209.617386 C257.030487,208.314316 255.549530,207.395630 254.166702,206.347473 C227.581207,186.196732 190.805511,197.117828 179.823349,228.597870 C178.308716,232.939499 177.317780,237.715057 177.358414,242.278381 C177.400314,246.983566 175.345520,248.196182 171.390976,248.792679 C157.149292,250.940765 144.719086,257.037476 134.166183,266.787872 C120.255821,279.640381 112.350319,295.447876 110.776390,314.464691 C107.809517,350.311707 129.849503,374.561401 154.477051,386.554077 C173.295471,395.717957 193.005753,401.246185 213.978790,402.049530 C214.893066,402.084564 215.795242,402.436096 217.466431,402.811798 C216.400726,403.614441 215.949707,404.248718 215.528259,404.229614 C182.613403,402.739777 152.613174,393.671204 128.125992,370.406128 C126.925354,369.265442 125.930725,367.907867 124.625519,366.367706 Z';

const SMILE_PATH =
  'M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z';

/* ------------------------------------------------------------------ */
/* The cloud drops into the gap, knocks both 4s, and is sorry.        */
/* One sequence, then everything rests. Drag the cloud to push them.  */
/* ------------------------------------------------------------------ */

function FallingCloud404({ reduceMotion }: { reduceMotion: boolean }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [landed, setLanded] = useState(reduceMotion);
  const [cheered, setCheered] = useState(false);

  const dragX = useMotionValue(0);
  const leftPush = useTransform(dragX, [-90, 0], [-16, 0]);
  const rightPush = useTransform(dragX, [0, 90], [0, 16]);

  useEffect(() => {
    if (reduceMotion) return;
    let cancelled = false;

    const run = async () => {
      // Fall: accelerates, stretches slightly
      animate('.ground', { opacity: [0, 1], scaleX: [0.3, 1] }, { duration: 0.5, delay: 0.35, ease: 'easeIn' });
      await animate(
        '.drop',
        { y: [-700, 0], scaleX: [0.92, 0.92], scaleY: [1.1, 1.1] },
        { duration: 0.5, delay: 0.35, ease: [0.55, 0, 1, 0.45] }
      );
      if (cancelled) return;

      // Impact: cloud flattens, the 4s get shoved off balance
      animate('.four-left', { x: -16, rotate: -15 }, { duration: 0.16, ease: 'easeOut' });
      animate('.four-right', { x: 16, rotate: 19 }, { duration: 0.18, ease: 'easeOut' });
      await animate('.drop', { scaleX: 1.2, scaleY: 0.76 }, { duration: 0.09, ease: 'easeOut' });
      if (cancelled) return;

      // Recovery: each settles at its own pace. The right 4 stays a bit crooked.
      animate('.drop', { scaleX: 1, scaleY: 1 }, { type: 'spring', stiffness: 520, damping: 13 });
      animate('.four-left', { x: 0, rotate: 0 }, { type: 'spring', stiffness: 260, damping: 11 });
      animate('.four-right', { x: 6, rotate: 7 }, { type: 'spring', stiffness: 170, damping: 9, delay: 0.05 });

      // The frown arrives a beat late
      await new Promise((r) => setTimeout(r, 420));
      if (!cancelled) setLanded(true);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [animate, reduceMotion]);

  const frowning = landed && !cheered;

  return (
    <div
      ref={scope}
      role="img"
      aria-label="404"
      className="flex items-end justify-center gap-1.5 sm:gap-4 leading-none font-bold select-none text-[clamp(3.75rem,20vw,7.5rem)] lg:text-[clamp(6rem,12vw,10.5rem)]"
    >
      <motion.span className="inline-block" style={{ rotate: leftPush, originX: 0, originY: 0.85 }}>
        <span className="four-left inline-block" style={{ transformOrigin: '0% 85%' }}>
          4
        </span>
      </motion.span>

      <div className="relative z-10">
        <div className="absolute -bottom-1 left-[12%] right-[12%]">
          <div
            className="ground h-[6px] rounded-[50%] bg-black/15"
            style={{ opacity: reduceMotion ? 1 : 0 }}
          />
        </div>

        <motion.div
          drag={!reduceMotion && landed}
          dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
          dragElastic={0.5}
          dragTransition={{ bounceStiffness: 420, bounceDamping: 14 }}
          style={{ x: dragX }}
          onHoverStart={() => setCheered(true)}
          onHoverEnd={() => setCheered(false)}
          onTapStart={() => setCheered(true)}
          onTap={() => setCheered(false)}
          onTapCancel={() => setCheered(false)}
          whileDrag={{ cursor: 'grabbing' }}
          className="relative cursor-grab touch-none"
        >
          <motion.div
            className="drop"
            initial={reduceMotion ? false : { y: -700 }}
            style={{ originX: 0.5, originY: 1 }}
          >
            <svg viewBox="90 120 450 310" className="block h-[0.8em] w-auto overflow-visible" fill="none">
              <path d={CLOUD_PATH} stroke="#111111" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <motion.g
                initial={false}
                animate={{ scaleY: frowning ? -1 : 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 14 }}
              >
                <path d={SMILE_PATH} transform="translate(200, 160) scale(1.75)" fill="#9b5cff" />
              </motion.g>
            </svg>
          </motion.div>
        </motion.div>
      </div>

      <motion.span className="inline-block" style={{ rotate: rightPush, originX: 1, originY: 0.85 }}>
        <span className="four-right inline-block" style={{ transformOrigin: '100% 85%' }}>
          4
        </span>
      </motion.span>
    </div>
  );
}

const NEXT_LINKS = [
  { title: 'Latest event', sub: 'Cloud Quest recap and photos', to: '/event/3' },
  {
    title: 'Meetup',
    sub: 'RSVP for upcoming sessions',
    href: 'https://www.meetup.com/aws-cloud-club-at-manipal-university-jaipur/',
  },
  { title: 'Instagram', sub: 'Stories from campus', href: 'https://www.instagram.com/awssbg_muj/' },
];

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = !!useReducedMotion();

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
    // React Router tracks in-app history index in history.state.idx
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <main className="min-h-[100dvh] pt-20 sm:pt-16 bg-[#f5f3ef] text-[#111111] aws-grid-bg overflow-x-hidden flex flex-col">
      <div className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-6 py-6 sm:py-8 flex flex-col justify-center">
        <div className="grid items-center gap-6 lg:gap-8 lg:grid-cols-2">
          {/* Stage: the digits stand on a solid floor. First in the DOM so it leads on phones. */}
          <div className="lg:order-2 w-full max-w-sm sm:max-w-md lg:max-w-none mx-auto">
            <div className="border-b-[3px] border-[#111111] pb-1">
              <FallingCloud404 reduceMotion={reduceMotion} />
            </div>
            <p className="mt-2 flex justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#5f5f5f]">
              <span>Error 404</span>
              <span className="text-right">Drag the cloud</span>
            </p>
          </div>

          <div className="lg:order-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.055em] leading-[0.95]">
              This page
              <br />
              isn&apos;t in <span className="text-[#9b5cff]">our cloud.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#5f5f5f] leading-relaxed max-w-md mx-auto lg:mx-0">
              Nothing lives at <span className="font-mono text-[#111111] break-all">{pathname}</span>. It may have
              moved, or the link is mistyped.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
              <Link
                to="/"
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#111111] hover:bg-[#9b5cff] text-white hover:!text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2"
              >
                <Home className="w-4 h-4 shrink-0" />
                Back to home
              </Link>
              <button
                type="button"
                onClick={handleGoBack}
                className="w-full sm:w-auto px-7 py-3 rounded-xl border-2 border-[#111111] font-bold text-sm flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                Go back
              </button>
            </div>
          </div>
        </div>

        <nav aria-label="Other places to go" className="mt-8 lg:mt-10 grid gap-y-4 gap-x-8 sm:grid-cols-3">
          {NEXT_LINKS.map((item) => {
            const inner = (
              <>
                <span className="flex items-center justify-between gap-2 font-bold tracking-tight group-hover:text-[#9b5cff] transition-colors">
                  {item.title}
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </span>
                <span className="block mt-1 text-xs text-[#5f5f5f]">{item.sub}</span>
              </>
            );
            const cls =
              'group block pt-3 border-t-2 border-black/15 hover:border-[#9b5cff] transition-colors duration-200';
            return item.to ? (
              <Link key={item.title} to={item.to} className={cls}>
                {inner}
              </Link>
            ) : (
              <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            );
          })}
        </nav>
      </div>
    </main>
  );
}

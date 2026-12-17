import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';

const CLOUD_PATH =
  'M124.625519,366.367706 C90.049614,323.323853 113.159302,258.476105 166.787689,247.171188 C174.381729,245.570358 174.381714,245.570358 175.179276,237.827911 C178.830551,202.382675 220.192154,182.180435 250.478439,201.059662 C252.854919,202.541046 255.165329,204.128433 257.736664,205.817825 C259.788757,201.881851 261.597931,198.172379 263.615417,194.579865 C280.509094,164.497345 306.033051,146.140198 339.944366,140.475937 C393.607391,131.512527 444.557404,165.049271 458.904541,216.262772 C461.129272,224.204178 461.859100,232.595398 462.866608,240.829208 C463.198792,243.543945 464.048950,244.879776 466.546234,245.921234 C494.206421,257.456512 511.231476,277.907837 516.430725,307.453430 C520.763489,332.075317 513.782776,353.913086 497.962860,373.050385 C497.294617,373.858734 496.239563,374.347382 494.525024,374.318390 C495.113800,373.331757 495.578766,372.240906 496.309082,371.373444 C531.494324,329.583557 515.994202,268.086517 465.081451,247.862701 C461.944519,246.616653 460.886200,244.909805 460.723694,241.617249 C459.387543,214.544754 449.447723,191.098404 430.281799,171.839783 C378.627167,119.935379 289.817474,137.135651 261.209564,204.502716 C260.577057,205.992172 259.898468,207.462021 258.940887,209.617386 C257.030487,208.314316 255.549530,207.395630 254.166702,206.347473 C227.581207,186.196732 190.805511,197.117828 179.823349,228.597870 C178.308716,232.939499 177.317780,237.715057 177.358414,242.278381 C177.400314,246.983566 175.345520,248.196182 171.390976,248.792679 C157.149292,250.940765 144.719086,257.037476 134.166183,266.787872 C120.255821,279.640381 112.350319,295.447876 110.776390,314.464691 C107.809517,350.311707 129.849503,374.561401 154.477051,386.554077 C173.295471,395.717957 193.005753,401.246185 213.978790,402.049530 C214.893066,402.084564 215.795242,402.436096 217.466431,402.811798 C216.400726,403.614441 215.949707,404.248718 215.528259,404.229614 C182.613403,402.739777 152.613174,393.671204 128.125992,370.406128 C126.925354,369.265442 125.930725,367.907867 124.625519,366.367706 Z';

const SMILE_PATH =
  'M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z';

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  // The Amazon smile starts flipped into a frown and turns back on hover
  const [smiling, setSmiling] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found | AWS Student Builder Group MUJ';
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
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
    <main className="relative min-h-[100dvh] pt-16 bg-[#f5f3ef] text-[#111111] aws-grid-bg overflow-hidden flex items-center justify-center">
      {/* Soft ambient glow, same family as the hero */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <motion.div
          animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.16, 0.26, 0.16] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full bg-gradient-to-tr from-[#9b5cff] via-[#c084fc] to-[#fde68a] blur-[130px]"
          style={{ opacity: 0.18 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col items-center text-center">
        {/* Cloud logo: draws itself in, then floats */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          onMouseEnter={() => setSmiling(true)}
          onMouseLeave={() => setSmiling(false)}
          onFocus={() => setSmiling(true)}
          onBlur={() => setSmiling(false)}
          className="relative w-44 sm:w-60 aspect-[450/310] mb-4 sm:mb-6 cursor-pointer"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[#9b5cff]/10 rounded-full blur-2xl pointer-events-none" />
          <svg
            viewBox="90 120 450 310"
            className="relative w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d={CLOUD_PATH}
              stroke="#111111"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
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
                <path
                  d={SMILE_PATH}
                  transform="translate(200, 160) scale(1.75)"
                  fill="#9b5cff"
                />
              </g>
            </motion.g>
          </svg>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <p className="text-7xl sm:text-8xl md:text-9xl font-bold tracking-[-0.06em] leading-none text-[#111111]">
            404
          </p>
          <h1 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.04em] leading-tight text-[#111111]">
            This page isn&apos;t in our cloud
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5f5f5f] leading-relaxed max-w-md">
            The link may be mistyped, or the page was moved or removed. Head back home to find
            events, the team, and everything else the group is building.
          </p>

          {/* Request summary, styled like a console log entry */}
          <div className="mt-7 sm:mt-8 w-full max-w-md rounded-2xl bg-white border border-black/10 shadow-xs text-left overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-black/10 bg-[#faf8f5]">
              <span className="text-[11px] sm:text-xs font-semibold text-[#52525b]">
                Request details
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#7c3aed]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9b5cff]" />
                Not found
              </span>
            </div>
            <dl className="divide-y divide-black/5 text-xs sm:text-sm">
              <div className="flex items-start justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#666666] shrink-0">Path</dt>
                <dd className="font-mono text-[#111111] text-right break-all">{pathname}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#666666] shrink-0">Status</dt>
                <dd className="font-semibold text-[#111111]">404 Not Found</dd>
              </div>
              <div className="flex items-start justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#666666] shrink-0">Site</dt>
                <dd className="text-[#111111] text-right">AWS Student Builder Group MUJ</dd>
              </div>
            </dl>
          </div>

          {/* Actions */}
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row w-full sm:w-auto justify-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="group relative overflow-hidden w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#111111] text-white font-bold text-sm shadow-md transition-all duration-300 hover:text-white hover:shadow-[0_8px_30px_rgba(155,92,255,0.3)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ef]"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-25 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
              <Home className="relative z-10 w-4 h-4 text-[#b784ff]" />
              <span className="relative z-10">Back to home</span>
            </Link>

            <button
              type="button"
              onClick={handleGoBack}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/80 hover:bg-white text-[#111111] font-semibold text-sm border border-black/10 hover:border-[#9b5cff]/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2 backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5cff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f3ef]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go back</span>
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

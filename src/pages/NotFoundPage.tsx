import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Home, RefreshCw, Terminal } from "lucide-react";

const CuteAngel: React.FC = () => (
  <div className="relative flex items-center justify-center w-44 h-44 mx-auto mb-4 select-none">
    {/* Soft amber glow behind the angel */}
    <motion.div
      className="absolute inset-4 rounded-full bg-amber-400/15 blur-2xl"
      animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Twinkling sparkles */}
    {[
      { top: "12%", left: "16%", delay: 0 },
      { top: "18%", right: "14%", delay: 0.8 },
      { bottom: "26%", left: "10%", delay: 1.4 },
      { bottom: "22%", right: "12%", delay: 0.4 },
    ].map((pos, i) => (
      <motion.span
        key={i}
        className="absolute text-amber-300 text-xs"
        style={pos}
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          delay: pos.delay,
          ease: "easeInOut",
        }}
      >
        ✦
      </motion.span>
    ))}

    {/* Floating Angel SVG */}
    <motion.svg
      viewBox="0 0 180 180"
      className="relative z-10 w-40 h-40 overflow-visible"
      animate={{ y: [-6, 6, -6] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Left wing */}
      <motion.g
        style={{ transformOrigin: "68px 98px" }}
        animate={{ rotate: [-6, 12, -6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M68 98 C38 72, 14 78, 22 100 C28 116, 52 114, 68 106 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M64 103 C42 94, 28 102, 34 114 C40 124, 56 118, 66 110 Z"
          fill="#E2E8F0"
        />
      </motion.g>

      {/* Right wing */}
      <motion.g
        style={{ transformOrigin: "112px 98px" }}
        animate={{ rotate: [6, -12, 6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M112 98 C142 72, 166 78, 158 100 C152 116, 128 114, 112 106 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M116 103 C138 94, 152 102, 146 114 C140 124, 124 118, 114 110 Z"
          fill="#E2E8F0"
        />
      </motion.g>

      {/* Floating halo */}
      <motion.ellipse
        cx="90"
        cy="34"
        rx="24"
        ry="6.5"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="3.5"
        animate={{ y: [-2, 2, -2], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Little robe / body */}
      <path
        d="M64 128 C64 102, 116 102, 116 128 L124 146 C108 152, 72 152, 56 146 Z"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      {/* Amber collar / sash */}
      <path
        d="M72 112 Q90 122 108 112"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cute head */}
      <circle
        cx="90"
        cy="78"
        r="28"
        fill="#FFE4D6"
        stroke="#F2C6B2"
        strokeWidth="1.5"
      />

      {/* Fluffy hair puff */}
      <path
        d="M62 76 C60 52, 82 44, 96 46 C112 48, 120 60, 118 76 C110 64, 96 60, 84 64 C74 66, 66 70, 62 76 Z"
        fill="#F59E0B"
      />
      <circle cx="90" cy="49" r="6" fill="#FBBF24" />

      {/* Happy blinking eyes */}
      <motion.g
        style={{ transformOrigin: "90px 80px" }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          times: [0, 0.46, 0.5, 0.54, 1],
        }}
      >
        <circle cx="80" cy="80" r="3.2" fill="#1E293B" />
        <circle cx="100" cy="80" r="3.2" fill="#1E293B" />
        <circle cx="81" cy="78.8" r="1.1" fill="#FFFFFF" />
        <circle cx="101" cy="78.8" r="1.1" fill="#FFFFFF" />
      </motion.g>

      {/* Rosy cheeks */}
      <ellipse cx="72" cy="86" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="108" cy="86" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7" />

      {/* Sweet little 'o' surprised smile */}
      <circle cx="90" cy="89" r="2.8" fill="#E11D48" opacity="0.75" />

      {/* Soft cloud puff beneath the angel */}
      <g opacity="0.92">
        <ellipse cx="90" cy="154" rx="42" ry="12" fill="#1E293B" />
        <circle cx="62" cy="150" r="12" fill="#334155" />
        <circle cx="84" cy="146" r="15" fill="#475569" />
        <circle cx="106" cy="148" r="13" fill="#334155" />
        <circle cx="122" cy="152" r="9" fill="#1E293B" />
      </g>
    </motion.svg>
  </div>
);

const NotFoundPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [traceId, setTraceId] = useState("");

  useEffect(() => {
    const id = Math.random().toString(16).substring(2, 10).toUpperCase();
    setTraceId(`ERR-${id}`);
  }, [location.pathname]);

  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-[#07090E] text-zinc-100 flex flex-col items-center justify-center px-6 py-24 font-sans relative overflow-hidden">
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient top glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[640px] bg-amber-500/[0.06] blur-[120px]" />

      <div className="relative z-10 w-full max-w-2xl border border-zinc-800 bg-[#0B0F17]">
        {/* Top status bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-[#090C12] px-4 py-2.5 text-xs font-mono">
          <span className="text-amber-400">HTTP_404 :: LOST_IN_THE_CLOUDS</span>
          <span className="text-zinc-500">TRACE {traceId || "ERR-00000000"}</span>
        </div>

        {/* Main body */}
        <div className="p-8 sm:p-10 text-center">
          <CuteAngel />

          <div className="flex items-center justify-center gap-3 mb-3">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white font-mono leading-none">
              404
            </h1>
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 border border-amber-500/30 bg-amber-500/10 px-2.5 py-1">
              Page Not Found
            </span>
          </div>

          <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-md mx-auto">
            Even our little cloud angel couldn&apos;t find this route. It may
            have floated away or never been deployed.
          </p>

          {/* Diagnostic log block */}
          <div className="border border-zinc-800 bg-[#07090E] p-4 font-mono text-xs sm:text-sm space-y-2 mb-8 text-left">
            <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-800/80 pb-2 mb-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-amber-400" />
                <span>cloud_angel.log</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-zinc-600">
                ap-south-1
              </span>
            </div>
            <p className="text-zinc-400">
              <span className="text-zinc-600 select-none">$ </span>
              locate --route{" "}
              <span className="text-amber-300 break-all">
                "{location.pathname}"
              </span>
            </p>
            <p className="text-rose-400">
              [MISS] 0 matching routes in client router table
            </p>
            <p className="text-zinc-500">
              [INFO] Angel status: hovering | Action: Guide user back home
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm px-5 py-2.5 transition-colors"
            >
              <Home className="h-4 w-4" />
              Return to Base
            </Link>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-200 hover:text-white text-sm font-medium px-5 py-2.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 text-sm px-4 py-2.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-zinc-800 bg-[#090C12] px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>AWS Student Builder Group · MUJ</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-emerald-400" />
            SYS_STATUS: OPERATIONAL
          </span>
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;

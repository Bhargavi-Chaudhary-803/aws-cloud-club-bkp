import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

const LostPolarScene: React.FC = () => (
  <div className="relative w-full max-w-md mx-auto select-none">
    {/* Soft circular radar/halo glow behind the characters */}
    <motion.div
      className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full border border-amber-500/15 bg-amber-500/[0.04]"
      animate={{ scale: [1, 1.06, 1], opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-44 w-44 rounded-full border border-zinc-700/40 bg-amber-500/[0.03]"
      animate={{ scale: [1.04, 0.98, 1.04] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />

    <svg
      viewBox="0 0 420 270"
      className="relative z-10 w-full h-auto overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ground shadow */}
      <ellipse cx="215" cy="240" rx="165" ry="12" fill="#090C12" />

      {/* Sleeping Polar Bear */}
      <motion.g
        style={{ transformOrigin: "215px 235px" }}
        animate={{ scaleY: [1, 1.018, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Back leg */}
        <path
          d="M312 204 C338 202, 360 198, 368 214 C374 226, 364 238, 344 238 L302 232 Z"
          fill="#E4E4E7"
          stroke="#A1A1AA"
          strokeWidth="1.5"
        />
        {/* Body */}
        <path
          d="M110 218 C118 164, 178 122, 246 126 C298 129, 326 168, 336 226 L112 234 Z"
          fill="#F4F4F5"
          stroke="#A1A1AA"
          strokeWidth="1.5"
        />
        {/* Highlight on bear's back */}
        <path
          d="M148 188 C164 146, 206 130, 248 134 C276 136, 294 156, 300 180 C268 192, 198 196, 148 188 Z"
          fill="#FFFFFF"
          opacity="0.9"
        />
        {/* Front resting paw */}
        <path
          d="M174 218 C196 208, 224 210, 248 218 C258 222, 258 234, 244 236 L176 236 C166 236, 166 222, 174 218 Z"
          fill="#E4E4E7"
          stroke="#A1A1AA"
          strokeWidth="1.5"
        />
        {/* Head */}
        <path
          d="M138 206 C138 184, 114 174, 92 184 C74 192, 58 206, 58 218 C58 230, 78 236, 108 234 C128 232, 138 222, 138 206 Z"
          fill="#FFFFFF"
          stroke="#A1A1AA"
          strokeWidth="1.5"
        />
        {/* Ears */}
        <circle
          cx="104"
          cy="182"
          r="9"
          fill="#F4F4F5"
          stroke="#A1A1AA"
          strokeWidth="1.5"
        />
        <circle cx="132" cy="188" r="9" fill="#E4E4E7" stroke="#A1A1AA" strokeWidth="1.5" />
        <circle cx="132" cy="189" r="4.5" fill="#27272A" />
        {/* Closed sleeping eye */}
        <path
          d="M92 204 Q97 209 102 204"
          stroke="#27272A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Nose */}
        <ellipse cx="62" cy="216" rx="6.5" ry="5" fill="#090C12" />
        <circle cx="60" cy="214.5" r="1.6" fill="#71717A" />
      </motion.g>

      {/* Floating Zzzs */}
      {[
        { x: 54, y: 186, size: 15, delay: 0 },
        { x: 46, y: 162, size: 19, delay: 0.7 },
        { x: 38, y: 136, size: 22, delay: 1.4 },
      ].map((z, i) => (
        <motion.text
          key={i}
          x={z.x}
          y={z.y}
          fill="#A1A1AA"
          fontFamily="monospace"
          fontWeight="700"
          fontSize={z.size}
          animate={{ y: [0, -10, 0], opacity: [0.25, 0.9, 0.25] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            delay: z.delay,
            ease: "easeInOut",
          }}
        >
          Z
        </motion.text>
      ))}

      {/* Left Penguin holding the amber map */}
      <motion.g
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Feet */}
        <ellipse cx="212" cy="133" rx="5" ry="2.5" fill="#F59E0B" />
        <ellipse cx="226" cy="133" rx="5" ry="2.5" fill="#F59E0B" />
        {/* Body */}
        <ellipse cx="219" cy="112" rx="14" ry="21" fill="#090C12" stroke="#3F3F46" strokeWidth="1.5" />
        {/* Belly */}
        <ellipse cx="219" cy="116" rx="9" ry="14" fill="#F4F4F5" />
        {/* Eyes */}
        <circle cx="214" cy="100" r="2.2" fill="#FFFFFF" />
        <circle cx="224" cy="100" r="2.2" fill="#FFFFFF" />
        <circle cx="214.5" cy="100.3" r="1" fill="#090C12" />
        <circle cx="224.5" cy="100.3" r="1" fill="#090C12" />
        {/* Beak */}
        <polygon points="219,103 215.5,107 222.5,107" fill="#FBBF24" />
        {/* Folded Map */}
        <path
          d="M202 109 L213 113 L219 109 L225 113 L236 109 L236 125 L225 129 L219 125 L213 129 L202 125 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="1"
        />
        <line x1="213" y1="113" x2="213" y2="129" stroke="#D97706" strokeWidth="1" />
        <line x1="225" y1="113" x2="225" y2="129" stroke="#D97706" strokeWidth="1" />
        {/* Map highlight */}
        <path d="M219 109 L225 113 L225 129 L219 125 Z" fill="#FBBF24" opacity="0.65" />
      </motion.g>

      {/* Right Penguin scratching head with question bubble */}
      <motion.g
        animate={{ y: [2, -2, 2] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Feet */}
        <ellipse cx="252" cy="133" rx="5" ry="2.5" fill="#F59E0B" />
        <ellipse cx="266" cy="133" rx="5" ry="2.5" fill="#F59E0B" />
        {/* Body */}
        <ellipse cx="259" cy="110" rx="14" ry="23" fill="#090C12" stroke="#3F3F46" strokeWidth="1.5" />
        {/* Belly */}
        <ellipse cx="259" cy="115" rx="9" ry="15" fill="#F4F4F5" />
        {/* Raised flipper scratching head */}
        <path
          d="M271 106 Q282 96 271 90"
          stroke="#090C12"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Eyes */}
        <circle cx="254" cy="96" r="2.2" fill="#FFFFFF" />
        <circle cx="264" cy="96" r="2.2" fill="#FFFFFF" />
        <circle cx="254.5" cy="95.8" r="1" fill="#090C12" />
        <circle cx="264.5" cy="95.8" r="1" fill="#090C12" />
        {/* Beak */}
        <polygon points="259,99 255.5,103 262.5,103" fill="#FBBF24" />
      </motion.g>

      {/* Thought bubble with '?' */}
      <motion.g
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="272" cy="82" r="2.5" fill="#F4F4F5" />
        <circle cx="277" cy="75" r="3.5" fill="#F4F4F5" />
        <rect x="276" y="48" width="26" height="22" rx="11" fill="#F4F4F5" />
        <text
          x="289"
          y="64"
          textAnchor="middle"
          fill="#090C12"
          fontFamily="monospace"
          fontWeight="700"
          fontSize="14"
        >
          ?
        </text>
      </motion.g>
    </svg>
  </div>
);

const NotFoundPage: React.FC = () => {
  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-[#07090E] text-zinc-100 flex items-center justify-center px-6 py-24 font-sans relative overflow-hidden">
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Left column: Copy + CTA */}
        <div className="text-left">
          <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-white mb-4">
            Oops!
          </h1>
          <h2 className="text-2xl sm:text-3xl font-light text-amber-400 mb-4">
            Where are we?
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed max-w-sm mb-8">
            The page you are looking for was moved, removed, renamed, or might
            never have existed.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm px-6 py-3 transition-colors"
          >
            <Home className="h-4 w-4" />
            Go Home
          </Link>
        </div>

        {/* Right column: Animated lost scene */}
        <div className="w-full">
          <LostPolarScene />
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;

import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Terminal, ArrowLeft, Home, RefreshCw, AlertTriangle } from "lucide-react";

const NotFoundPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [traceId, setTraceId] = useState("");

  useEffect(() => {
    const id = Math.random().toString(16).substring(2, 10).toUpperCase();
    setTraceId(`ERR-${id}`);
  }, [location.pathname]);

  return (
    <main className="min-h-screen bg-[#07090E] text-zinc-100 flex flex-col items-center justify-center px-6 py-16 font-sans relative overflow-hidden">
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 w-full max-w-2xl border border-zinc-800 bg-[#0B0F17] shadow-2xl">
        {/* Top status bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-[#090C12] px-4 py-2.5 text-xs font-mono">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>HTTP_404 :: ROUTE_UNRESOLVED</span>
          </div>
          <span className="text-zinc-500">TRACE {traceId || "ERR-00000000"}</span>
        </div>

        {/* Main body */}
        <div className="p-8 sm:p-10">
          <div className="flex items-baseline gap-4 mb-4">
            <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-white font-mono">
              404
            </h1>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 border border-amber-500/30 bg-amber-500/10 px-2.5 py-1">
              Endpoint Not Found
            </span>
          </div>

          <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-lg">
            The requested route does not exist on this deployment, was moved, or
            has not been provisioned yet.
          </p>

          {/* Diagnostic log block */}
          <div className="border border-zinc-800 bg-[#07090E] p-4 font-mono text-xs sm:text-sm space-y-2 mb-8">
            <div className="flex items-center gap-2 text-zinc-500 border-b border-zinc-800/80 pb-2 mb-2">
              <Terminal className="h-3.5 w-3.5 text-amber-400" />
              <span>diagnostic_output.log</span>
            </div>
            <p className="text-zinc-400">
              <span className="text-zinc-600 select-none">$ </span>
              resolve --path{" "}
              <span className="text-amber-300 break-all">
                "{location.pathname}"
              </span>
            </p>
            <p className="text-rose-400">
              [FAIL] 0 matching routes in client router table
            </p>
            <p className="text-zinc-500">
              [INFO] Status: 404 | Region: ap-south-1 | Action: Redirect recommended
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3">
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
          <span>SYS_STATUS: OPERATIONAL</span>
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;

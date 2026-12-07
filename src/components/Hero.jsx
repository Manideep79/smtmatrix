import { useState } from 'react';
import { ArrowRightIcon, CheckIcon } from './Icons';
import AsyncBadge from './AsyncBadge';

const MARKET_PILLS = [
  'Forex',
  'Crypto',
  'NIFTY',
  'BANKNIFTY',
];

// Purely illustrative candlestick geometry (relative SVG coordinates, not real market prices)
const CANDLES = [
  { x: 18, open: 108, close: 92, high: 84, low: 116, bullish: true },
  { x: 42, open: 92, close: 102, high: 86, low: 112, bullish: false },
  { x: 66, open: 102, close: 84, high: 78, low: 108, bullish: true },
  { x: 90, open: 84, close: 70, high: 62, low: 92, bullish: true },
  { x: 114, open: 70, close: 82, high: 64, low: 90, bullish: false },
  { x: 138, open: 82, close: 94, high: 76, low: 102, bullish: false },
  { x: 162, open: 94, close: 74, high: 66, low: 99, bullish: true },
  { x: 186, open: 74, close: 58, high: 48, low: 80, bullish: true },
  { x: 210, open: 58, close: 68, high: 52, low: 76, bullish: false },
  { x: 234, open: 68, close: 46, high: 38, low: 74, bullish: true },
  { x: 258, open: 46, close: 34, high: 26, low: 54, bullish: true },
  { x: 282, open: 34, close: 48, high: 29, low: 58, bullish: false },
  { x: 306, open: 48, close: 28, high: 20, low: 52, bullish: true },
  { x: 330, open: 28, close: 20, high: 14, low: 36, bullish: true },
];

const INDICATORS = [
  { label: 'EMA / RSI', state: 'Bullish Cross', tone: 'green' },
  { label: 'Volatility Band', state: 'Bearish Pullback', tone: 'rose' },
  { label: 'Bot Bridge', state: 'API Ready', tone: 'cyan' },
];

export default function Hero() {
  const [activeMarket, setActiveMarket] = useState('NIFTY');

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#04070f] bg-matrix-grid"
    >
      {/* Layered Futuristic Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#00ff88]/14 blur-[135px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-20 h-[30rem] w-[30rem] rounded-full bg-[#00e5ff]/14 blur-[145px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#00ff88]/10 via-[#00e5ff]/12 to-[#00ff88]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00ff88]/35 bg-[#071121]/90 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#00ff88] shadow-[0_0_24px_-8px_rgba(0,255,136,0.65)]">
              <span className="h-2 w-2 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88] animate-pulse-slow" />
              SMTMATRIX · Algo Developer
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.45rem] lg:leading-[1.08]">
              Automate Your Trading Technology{' '}
              <span className="text-gradient-brand">Across Global Markets.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Integrate your trading strategies with SMTMATRIX and automate supported trading
              workflows through a secure, scalable software platform.
            </p>

            {/* Key Architectural Pillars */}
            <ul className="mt-7 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {[
                'Custom strategy & bot integration',
                'Broker & exchange API connectivity',
                'Real-time data & multi-channel alerts',
                'Automated execution where supported',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00ff88]/15 text-[#00ff88]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#demo"
                className="glow-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-bold tracking-wide"
              >
                GET YOUR FREE SOFTWARE DEMO
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </a>
              <a
                href="#how-it-works"
                className="glow-btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-semibold tracking-wide"
              >
                EXPLORE HOW IT WORKS
              </a>
            </div>

            {/* Market Focus Tags */}
            <div className="mt-9 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-6">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Markets:
              </span>
              {['Forex', 'Crypto', 'Indian Markets', 'NSE/BSE', 'NIFTY', 'BANKNIFTY'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-800 bg-[#070e1c]/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <AsyncBadge />
            </div>
          </div>

          {/* Right Column: Futuristic Laptop / Dashboard Visual */}
          <div className="relative lg:col-span-6">
            {/* Ambient Gradient Halo Behind Laptop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#00ff88]/20 via-[#00e5ff]/15 to-transparent blur-2xl"
            />

            {/* Floating Card 1: Bullish Signal Trigger (Desktop floating, mobile stacked cleanly) */}
            <div className="animate-float-slow z-20 mb-3 hidden rounded-xl border border-[#00ff88]/40 bg-[#06111f]/95 px-3.5 py-2.5 shadow-[0_12px_32px_-10px_rgba(0,255,136,0.45)] backdrop-blur-md sm:absolute sm:-top-5 sm:right-4 sm:mb-0 sm:block">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#00ff88]">
                  Bullish Signal · Demo
                </span>
              </div>
              <p className="mt-1 font-display text-xs font-semibold text-white">
                Webhook Validated → Order Queued
              </p>
            </div>

            {/* Laptop Frame */}
            <div className="relative z-10">
              {/* Screen Lid / Bezel */}
              <div className="rounded-t-2xl border border-[#00e5ff]/35 bg-gradient-to-b from-[#0f1a30] to-[#070d1a] p-2 shadow-[0_0_65px_-20px_rgba(0,229,255,0.45)] sm:p-3">
                {/* Camera Dot */}
                <div className="mb-2 flex items-center justify-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <span className="h-1.5 w-8 rounded-full bg-slate-800" />
                </div>

                {/* Screen Viewport */}
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#030711] p-3.5 sm:p-4">
                  {/* Screen Top Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#00ff88] animate-pulse-slow" />
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-white">
                        SMTMATRIX AUTOMATION VIEW
                      </span>
                    </div>
                    <span className="rounded-md border border-[#00e5ff]/40 bg-[#00e5ff]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00e5ff]">
                      DEMO / ILLUSTRATIVE DATA
                    </span>
                  </div>

                  {/* Market Switcher Pills */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {MARKET_PILLS.map((market) => (
                        <button
                          key={market}
                          type="button"
                          onClick={() => setActiveMarket(market)}
                          aria-pressed={activeMarket === market}
                          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                            activeMarket === market
                              ? 'border-[#00ff88]/50 bg-[#00ff88]/12 text-[#00ff88]'
                              : 'border-slate-800 bg-[#091224] text-slate-300 hover:border-[#00e5ff]/50'
                          }`}
                        >
                          {market}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <span className="inline-flex items-center gap-1 text-[#00ff88]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88]" />
                        BULLISH
                      </span>
                      <span className="inline-flex items-center gap-1 text-rose-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                        BEARISH
                      </span>
                    </div>
                  </div>

                  {/* Chart Canvas (Illustrative Candles + Moving Glow Line) */}
                  <div className="relative mt-3 rounded-xl border border-slate-800/80 bg-[#050b18] p-3">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                      <span>{activeMarket} · ILLUSTRATIVE CANDLES</span>
                      <span>DEMO / ILLUSTRATIVE DATA</span>
                    </div>

                    <svg
                      viewBox="0 0 350 132"
                      className="h-40 w-full sm:h-48"
                      role="img"
                      aria-label="Illustrative bullish and bearish candlestick and trend line chart"
                    >
                      <defs>
                        <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#00ff88" />
                          <stop offset="100%" stopColor="#00e5ff" />
                        </linearGradient>
                      </defs>

                      {/* Horizontal Grid Lines */}
                      {[24, 52, 80, 108].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="350"
                          y2={y}
                          stroke="rgba(148,163,184,0.1)"
                          strokeDasharray="3 3"
                        />
                      ))}

                      {/* Shaded Trend Area */}
                      <path
                        d="M18 100 L66 90 L114 78 L162 82 L210 62 L258 42 L306 34 L330 24 L330 124 L18 124 Z"
                        fill="url(#areaGlow)"
                      />

                      {/* Bullish & Bearish Candlesticks */}
                      {CANDLES.map((c) => {
                        const top = Math.min(c.open, c.close);
                        const height = Math.max(Math.abs(c.close - c.open), 5);
                        const strokeColor = c.bullish ? '#00ff88' : '#fb7185';
                        return (
                          <g key={c.x}>
                            <line
                              x1={c.x}
                              y1={c.high}
                              x2={c.x}
                              y2={c.low}
                              stroke={strokeColor}
                              strokeWidth="1.5"
                              strokeOpacity="0.85"
                            />
                            <rect
                              x={c.x - 4.5}
                              y={top}
                              width="9"
                              height={height}
                              rx="1.5"
                              fill={strokeColor}
                              fillOpacity={c.bullish ? '0.9' : '0.85'}
                            />
                          </g>
                        );
                      })}

                      {/* Animated Cyan/Green Trend Curve */}
                      <path
                        d="M18 100 C55 96, 82 82, 114 78 C144 74, 152 86, 186 68 C216 52, 240 48, 258 42 C284 34, 308 32, 330 24"
                        fill="none"
                        stroke="url(#lineGrad)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className="animate-chart-line"
                      />

                      {/* Subtle Volume / Momentum Bars at Bottom */}
                      {CANDLES.map((c, idx) => {
                        const barH = 8 + ((idx * 7) % 14);
                        return (
                          <rect
                            key={`vol-${c.x}`}
                            x={c.x - 3}
                            y={128 - barH}
                            width="6"
                            height={barH}
                            rx="1"
                            fill={c.bullish ? '#00ff88' : '#00e5ff'}
                            fillOpacity="0.32"
                            className="animate-bar-breathe"
                            style={{ animationDelay: `${idx * 120}ms` }}
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Market Indicators Strip */}
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {INDICATORS.map((ind) => {
                      const dotClass =
                        ind.tone === 'green'
                          ? 'bg-[#00ff88]'
                          : ind.tone === 'rose'
                          ? 'bg-rose-400'
                          : 'bg-[#00e5ff]';
                      const textClass =
                        ind.tone === 'green'
                          ? 'text-[#00ff88]'
                          : ind.tone === 'rose'
                          ? 'text-rose-300'
                          : 'text-[#00e5ff]';

                      return (
                        <div
                          key={ind.label}
                          className="rounded-lg border border-slate-800/90 bg-[#071021] px-3 py-2"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {ind.label}
                          </p>
                          <p className={`mt-0.5 flex items-center gap-1.5 font-mono text-xs font-medium ${textClass}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                            {ind.state}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Laptop Chassis Base */}
              <div className="mx-auto h-3.5 w-[96%] rounded-b-xl border-x border-b border-slate-700/80 bg-gradient-to-b from-[#1a2744] to-[#0a1222] shadow-[0_14px_30px_-12px_rgba(0,229,255,0.45)] sm:h-4">
                <div className="mx-auto h-1 w-16 rounded-b-md bg-slate-600/70" />
              </div>
            </div>

            {/* Floating Card 2: Bearish Risk Guardrail (Desktop floating) */}
            <div className="animate-float-delayed z-20 hidden rounded-xl border border-rose-400/35 bg-[#0a0e1f]/95 px-3.5 py-2.5 shadow-[0_12px_32px_-10px_rgba(251,113,133,0.3)] backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-4 sm:block">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-300">
                  Bearish Exit Rule · Demo
                </span>
              </div>
              <p className="mt-1 font-display text-xs font-semibold text-white">
                Automated Risk Guardrail Active
              </p>
            </div>

            {/* Mobile Compact Summary Cards (Replaces floating overlays below sm to avoid clipping) */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:hidden">
              <div className="rounded-xl border border-[#00ff88]/30 bg-[#071120] p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#00ff88]">
                  Bullish · Demo
                </span>
                <p className="mt-1 text-xs font-medium text-white">Order Bridge Ready</p>
              </div>
              <div className="rounded-xl border border-rose-400/30 bg-[#0c1020] p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                  Bearish · Demo
                </span>
                <p className="mt-1 text-xs font-medium text-white">Exit Guardrail Armed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

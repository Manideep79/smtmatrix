import SectionHeader from './SectionHeader';
import { ArrowRightIcon } from './Icons';
import { MARKETS } from '../data/siteData';

const GLOBAL_NODES = [
  { id: 'ny', label: 'AMERICAS · FX / CRYPTO', cx: 195, cy: 108, tone: 'cyan' },
  { id: 'ldn', label: 'EUROPE · FOREX HUB', cx: 430, cy: 84, tone: 'green' },
  { id: 'ind', label: 'INDIA · NSE / BSE / NIFTY', cx: 615, cy: 132, tone: 'cyan' },
  { id: 'sg', label: 'APAC · GLOBAL APIs', cx: 735, cy: 174, tone: 'green' },
];

export default function Markets() {
  return (
    <section
      id="markets"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#04070f] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#00e5ff]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Markets & Technology"
          title="Workflows Across Global & Indian Market Environments"
          description="SMTMATRIX builds modular automation software adaptable across supported Forex, Crypto, Indian Markets, and custom rule-based strategy workflows."
        />

        {/* World-Market Connectivity Concept */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#00e5ff]/25 bg-[#060d1b]/95 p-5 shadow-[0_0_60px_-25px_rgba(0,229,255,0.3)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00ff88] shadow-[0_0_10px_#00ff88] animate-pulse-slow" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white">
                Global Market Connectivity Concept
              </span>
            </div>
            <span className="rounded-md border border-[#00e5ff]/35 bg-[#00e5ff]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#00e5ff]">
              Illustrative / Demo Data
            </span>
          </div>

          <div className="relative mt-4">
            <svg
              viewBox="0 0 900 240"
              className="h-44 w-full sm:h-60"
              role="img"
              aria-label="Illustrative world-market connectivity network linking Forex, Crypto, and Indian Markets"
            >
              <defs>
                <linearGradient id="worldArc1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00e5ff" />
                  <stop offset="100%" stopColor="#00ff88" />
                </linearGradient>
                <linearGradient id="worldArc2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00ff88" />
                  <stop offset="100%" stopColor="#00e5ff" />
                </linearGradient>
                <radialGradient id="nodeGlowCyan" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="nodeGlowGreen" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00ff88" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle Latitude / Longitude Grid */}
              {[48, 96, 144, 192].map((y) => (
                <line
                  key={`lat-${y}`}
                  x1="20"
                  y1={y}
                  x2="880"
                  y2={y}
                  stroke="rgba(148,163,184,0.09)"
                  strokeDasharray="4 6"
                />
              ))}
              {[150, 300, 450, 600, 750].map((x) => (
                <line
                  key={`lon-${x}`}
                  x1={x}
                  y1="14"
                  x2={x}
                  y2="226"
                  stroke="rgba(148,163,184,0.09)"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Stylized Minimal World Region Silhouettes */}
              <path
                d="M115 70 L235 60 L275 110 L245 170 L185 185 L140 140 Z"
                fill="rgba(0,229,255,0.05)"
                stroke="rgba(0,229,255,0.16)"
                strokeWidth="1"
              />
              <path
                d="M370 50 L495 45 L515 115 L455 165 L395 145 Z"
                fill="rgba(0,255,136,0.05)"
                stroke="rgba(0,255,136,0.16)"
                strokeWidth="1"
              />
              <path
                d="M545 65 L765 65 L805 145 L725 198 L610 175 L560 125 Z"
                fill="rgba(0,229,255,0.05)"
                stroke="rgba(0,229,255,0.16)"
                strokeWidth="1"
              />

              {/* Glowing Inter-Market Arcs */}
              <path
                d="M195 108 Q312 36 430 84"
                fill="none"
                stroke="url(#worldArc1)"
                strokeWidth="2.2"
                className="animate-chart-line"
              />
              <path
                d="M430 84 Q525 56 615 132"
                fill="none"
                stroke="url(#worldArc2)"
                strokeWidth="2.2"
                className="animate-chart-line"
              />
              <path
                d="M615 132 Q678 122 735 174"
                fill="none"
                stroke="url(#worldArc1)"
                strokeWidth="2"
                className="animate-chart-line"
              />
              <path
                d="M195 108 Q410 195 615 132"
                fill="none"
                stroke="rgba(0,255,136,0.3)"
                strokeWidth="1.4"
                strokeDasharray="5 5"
              />

              {/* Glowing Hub Nodes */}
              {GLOBAL_NODES.map((node) => {
                const isCyan = node.tone === 'cyan';
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="26"
                      fill={isCyan ? 'url(#nodeGlowCyan)' : 'url(#nodeGlowGreen)'}
                      className="animate-pulse-slow"
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="5.5"
                      fill={isCyan ? '#00e5ff' : '#00ff88'}
                      stroke="#04070f"
                      strokeWidth="2"
                    />
                    <rect
                      x={node.cx - 72}
                      y={node.cy + 14}
                      width="144"
                      height="22"
                      rx="6"
                      fill="rgba(4, 7, 15, 0.9)"
                      stroke={isCyan ? 'rgba(0,229,255,0.35)' : 'rgba(0,255,136,0.35)'}
                    />
                    <text
                      x={node.cx}
                      y={node.cy + 28.5}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 4 Market Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETS.map((market) => {
            const isGreen = market.accent === 'green';
            return (
              <article
                key={market.id}
                className="glow-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        isGreen ? 'text-[#00ff88]' : 'text-[#00e5ff]'
                      }`}
                    >
                      {market.subtitle}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isGreen
                          ? 'bg-[#00ff88] shadow-[0_0_8px_#00ff88]'
                          : 'bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]'
                      }`}
                    />
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                    {market.name}
                  </h3>

                  <ul className="mt-5 space-y-2.5">
                    {market.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-[#050b17]/90 px-3 py-2 font-mono text-xs text-slate-100"
                      >
                        <span>{item}</span>
                        <span className={isGreen ? 'text-[#00ff88]' : 'text-[#00e5ff]'}>•</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                  {market.note}
                </p>
              </article>
            );
          })}
        </div>

        {/* Section CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-[#070d1a]/80 px-6 py-5 sm:flex-row">
          <p className="text-center text-sm text-slate-300 sm:text-left">
            Want to see if your market instruments and broker APIs fit an automated workflow?
          </p>
          <a
            href="/demo"
            className="glow-btn-primary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            Discuss Your Strategy
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

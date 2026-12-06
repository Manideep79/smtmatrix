import { useState } from 'react';
import SectionHeader from './SectionHeader';
import { CheckIcon } from './Icons';
import { ARCHITECTURE_LAYERS, TECH_CATEGORIES } from '../data/siteData';

export default function Technology() {
  const [activeLayerId, setActiveLayerId] = useState(ARCHITECTURE_LAYERS[2].id);

  return (
    <section
      id="technology"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#04070f] bg-matrix-grid py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 h-96 w-96 rounded-full bg-[#00ff88]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Technology Behind SMTMATRIX"
          description="Modern web engineering, modular backend services, and API integration layers built for clarity and maintainability."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Architecture Flow Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#00e5ff]/25 bg-[#070e1c]/95 p-5 shadow-[0_0_55px_-22px_rgba(0,229,255,0.35)] sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00e5ff]">
                    Interactive Architecture
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-white">
                    Execution Flow Stack
                  </p>
                </div>
                <span className="rounded-md border border-[#00ff88]/30 bg-[#00ff88]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00ff88]">
                  Tap Layer
                </span>
              </div>

              <div className="mt-5 flex flex-col items-stretch">
                {ARCHITECTURE_LAYERS.map((layer, index) => {
                  const isActive = layer.id === activeLayerId;
                  const isGreen = layer.accent === 'green';
                  return (
                    <div key={layer.id} className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        onMouseEnter={() => setActiveLayerId(layer.id)}
                        aria-pressed={isActive}
                        className={`w-full rounded-xl border p-3.5 text-left transition-all duration-200 ${
                          isActive
                            ? isGreen
                              ? 'border-[#00ff88]/70 bg-[#0c1d28] shadow-[0_0_24px_-8px_rgba(0,255,136,0.65)]'
                              : 'border-[#00e5ff]/70 bg-[#0c1a2e] shadow-[0_0_24px_-8px_rgba(0,229,255,0.65)]'
                            : 'border-slate-800 bg-[#060c18] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-white sm:text-base">
                            {layer.title}
                          </span>
                          <span
                            className={`h-2 w-2 rounded-full transition-transform ${
                              isActive ? 'scale-125' : 'opacity-60'
                            } ${isGreen ? 'bg-[#00ff88]' : 'bg-[#00e5ff]'}`}
                          />
                        </div>
                        <p
                          className={`mt-1 text-xs leading-relaxed transition-colors ${
                            isActive ? 'text-slate-200' : 'text-slate-400'
                          }`}
                        >
                          {layer.subtitle}
                        </p>
                      </button>

                      {index < ARCHITECTURE_LAYERS.length - 1 && (
                        <div className="flex flex-col items-center py-1" aria-hidden="true">
                          <div className="h-3.5 w-[2px] bg-gradient-to-b from-[#00ff88]/70 to-[#00e5ff]/70 animate-pulse-slow" />
                          <span className="text-[11px] leading-none text-[#00e5ff]">↓</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: 5 Technology Category Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {TECH_CATEGORIES.map((category, idx) => {
              const isGreen = category.accent === 'green';
              const spanFull = idx === TECH_CATEGORIES.length - 1 ? 'sm:col-span-2' : '';
              return (
                <article
                  key={category.id}
                  className={`glow-card flex flex-col rounded-2xl p-5 sm:p-6 ${spanFull}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-block rounded-md border px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] ${
                        isGreen
                          ? 'border-[#00ff88]/35 bg-[#00ff88]/10 text-[#00ff88]'
                          : 'border-[#00e5ff]/35 bg-[#00e5ff]/10 text-[#00e5ff]'
                      }`}
                    >
                      {category.label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isGreen ? 'bg-[#00ff88]' : 'bg-[#00e5ff]'
                      }`}
                    />
                  </div>

                  <ul
                    className={`mt-4 gap-2.5 ${
                      idx === TECH_CATEGORIES.length - 1
                        ? 'grid sm:grid-cols-2'
                        : 'flex flex-col'
                    }`}
                  >
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isGreen
                              ? 'bg-[#00ff88]/15 text-[#00ff88]'
                              : 'bg-[#00e5ff]/15 text-[#00e5ff]'
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Supported Integrations Disclaimer */}
        <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-xs leading-relaxed text-slate-400">
          Supported integrations vary by broker, exchange, API availability and applicable
          requirements.
        </p>
      </div>
    </section>
  );
}

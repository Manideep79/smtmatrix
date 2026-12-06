import SectionHeader from './SectionHeader';
import { FeatureIcon } from './Icons';
import { FEATURES } from '../data/siteData';

export default function Features() {
  return (
    <section
      id="features"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#050a14] py-20 sm:py-24"
    >
      {/* Subtle Ambient Glass Backdrop Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-24 h-80 w-80 rounded-full bg-[#00ff88]/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-80 w-80 rounded-full bg-[#00e5ff]/8 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Why SMTMATRIX?"
          description="Purpose-built trading automation software designed to connect your defined strategy logic to supported market infrastructure with clarity and engineering discipline."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const isGreen = feature.accent === 'green';
            return (
              <article
                key={feature.id}
                className="glow-card group relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                {/* Top Hover Accent Line */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    isGreen
                      ? 'bg-gradient-to-r from-transparent via-[#00ff88] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent'
                  }`}
                />

                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${
                      isGreen
                        ? 'border-[#00ff88]/35 bg-[#00ff88]/10 text-[#00ff88] shadow-[0_0_22px_-6px_rgba(0,255,136,0.55)] group-hover:shadow-[0_0_28px_-4px_rgba(0,255,136,0.75)]'
                        : 'border-[#00e5ff]/35 bg-[#00e5ff]/10 text-[#00e5ff] shadow-[0_0_22px_-6px_rgba(0,229,255,0.55)] group-hover:shadow-[0_0_28px_-4px_rgba(0,229,255,0.75)]'
                    }`}
                  >
                    <FeatureIcon name={feature.icon} className="h-6 w-6" />
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${
                      isGreen
                        ? 'border-[#00ff88]/25 bg-[#00ff88]/5 text-[#00ff88]'
                        : 'border-[#00e5ff]/25 bg-[#00e5ff]/5 text-[#00e5ff]'
                    }`}
                  >
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Compliance & Integration Scope Disclaimer */}
        <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-xs leading-relaxed text-slate-400">
          Features and integrations depend on supported brokers, exchanges, APIs and applicable
          regulations.
        </p>
      </div>
    </section>
  );
}

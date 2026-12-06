import SectionHeader from './SectionHeader';
import { WORKFLOW_STEPS } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#050a14] py-20 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Implementation Process"
          title="How SMTMATRIX Works"
          description="A structured five-step engineering workflow from initial strategy rules to validated deployment."
        />

        {/* Desktop Horizontal Timeline (lg+) */}
        <div className="relative mt-14 hidden lg:block">
          {/* Glowing Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[10%] left-[10%] h-[2px] bg-gradient-to-r from-[#00ff88]/50 via-[#00e5ff]/60 to-[#00ff88]/50"
          />

          <div className="grid grid-cols-5 gap-5">
            {WORKFLOW_STEPS.map((item, idx) => {
              const isCyan = idx % 2 === 1;
              return (
                <article key={item.step} className="relative flex flex-col items-center text-center">
                  {/* Glowing Numbered Circle */}
                  <div
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-[#04070f] font-mono text-base font-bold transition-transform duration-300 hover:scale-110 ${
                      isCyan
                        ? 'border-[#00e5ff] text-[#00e5ff] shadow-[0_0_24px_-4px_rgba(0,229,255,0.8)]'
                        : 'border-[#00ff88] text-[#00ff88] shadow-[0_0_24px_-4px_rgba(0,255,136,0.8)]'
                    }`}
                  >
                    {item.num}
                  </div>

                  <div className="glow-card mt-6 flex h-full w-full flex-col rounded-2xl p-5 text-left">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.18em] ${
                        isCyan ? 'text-[#00e5ff]' : 'text-[#00ff88]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline (< lg) */}
        <div className="relative mt-12 space-y-6 pl-8 lg:hidden">
          {/* Glowing Vertical Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-5 w-[2px] bg-gradient-to-b from-[#00ff88] via-[#00e5ff] to-[#00ff88]/40"
          />

          {WORKFLOW_STEPS.map((item, idx) => {
            const isCyan = idx % 2 === 1;
            return (
              <article key={item.step} className="relative pl-6">
                {/* Glowing Numbered Circle */}
                <div
                  className={`absolute top-4 -left-[22px] z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#04070f] font-mono text-xs font-bold ${
                    isCyan
                      ? 'border-[#00e5ff] text-[#00e5ff] shadow-[0_0_18px_-3px_rgba(0,229,255,0.8)]'
                      : 'border-[#00ff88] text-[#00ff88] shadow-[0_0_18px_-3px_rgba(0,255,136,0.8)]'
                  }`}
                >
                  {item.num}
                </div>

                <div className="glow-card rounded-2xl p-5">
                  <span
                    className={`font-mono text-[11px] font-semibold tracking-[0.18em] ${
                      isCyan ? 'text-[#00e5ff]' : 'text-[#00ff88]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Required Performance Disclaimer */}
        <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-xs leading-relaxed text-slate-400">
          Past or simulated performance does not guarantee future results.
        </p>
      </div>
    </section>
  );
}

import SectionHeader from './SectionHeader';
import { ArrowRightIcon } from './Icons';
import { TRADER_BENEFITS } from '../data/siteData';

export default function BuiltForTraders() {
  return (
    <section
      id="built-for-traders"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#050a14] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00ff88]/8 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Software Value"
          title="Built for Traders Who Want Automation"
          description="Practical software infrastructure focused on consistency, rule discipline, and maintainable strategy workflows."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRADER_BENEFITS.map((card) => {
            const isGreen = card.accent === 'green';
            return (
              <article key={card.id} className="glow-card flex flex-col rounded-2xl p-6">
                <span
                  className={`font-mono text-xs font-bold tracking-[0.2em] ${
                    isGreen ? 'text-[#00ff88]' : 'text-[#00e5ff]'
                  }`}
                >
                  {card.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.description}</p>
              </article>
            );
          })}
        </div>

        {/* Large CTA Banner */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#00ff88]/25 bg-gradient-to-r from-[#071324] via-[#09182c] to-[#071222] p-7 text-center shadow-[0_0_55px_-22px_rgba(0,255,136,0.3)] sm:p-10">
          <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Have a Trading Strategy You Want to Automate?
          </h3>
          <div className="mt-6 flex justify-center">
            <a
              href="/demo"
              className="glow-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold tracking-wide"
            >
              GET YOUR FREE SOFTWARE DEMO
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

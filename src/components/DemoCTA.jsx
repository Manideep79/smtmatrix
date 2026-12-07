import { CheckIcon } from './Icons';
import AsyncBadge from './AsyncBadge';
import DemoRequestForm from './DemoRequestForm';

export default function DemoCTA({ headingLevel = 'h2' }) {
  const Heading = headingLevel;

  return (
    <section
      id="demo"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#04070f] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#00ff88]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#00e5ff]/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#00e5ff]/25 bg-gradient-to-br from-[#0b1528]/95 via-[#070e1c]/98 to-[#050a14] p-6 shadow-[0_0_70px_-25px_rgba(0,229,255,0.3)] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#00ff88]">
                Async Strategy Review
              </span>

              <Heading className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Get Your Free Software Demo
              </Heading>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Share your market focus and strategy requirements so our engineering team can walk
                you through how SMTMATRIX structures custom automation software.
              </p>

              <div className="mt-5">
                <AsyncBadge />
              </div>

              <ul className="mt-7 space-y-3 text-sm text-slate-200">
                {[
                  'Review your rule-based workflow and entry/exit logic',
                  'Evaluate compatible broker, exchange, and webhook APIs',
                  'Outline testing, validation, and deployment steps',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00e5ff]/15 text-[#00e5ff]">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right API-Ready Form */}
            <div className="lg:col-span-7">
              <DemoRequestForm idPrefix="demo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

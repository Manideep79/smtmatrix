import { ArrowRightIcon } from './Icons';
import AsyncBadge from './AsyncBadge';
import { GOOGLE_DEMO_FORM_URL } from '../data/siteData';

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
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#00ff88]">
              Free Software Demo
            </span>

            <Heading className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get Your Free Software Demo
            </Heading>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Request your demo using the form below. Our team reviews every submission and
              responds asynchronously via WhatsApp, Telegram, or Email.
            </p>

            <div className="mt-5 flex justify-center">
              <AsyncBadge />
            </div>

            <div className="mt-8">
              <a
                href={GOOGLE_DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn-primary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold tracking-wide"
              >
                REQUEST FREE SOFTWARE DEMO
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <p className="mt-4 font-mono text-xs text-slate-400">
                Opens the demo request form in a new tab.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

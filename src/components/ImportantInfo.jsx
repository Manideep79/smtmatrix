import SectionHeader from './SectionHeader';
import { ArrowRightIcon } from './Icons';

const IMPORTANT_PARAGRAPHS = [
  'SMTMATRIX provides technology/software services for trading automation. We do not guarantee profits, returns or trading performance. Trading and investment activities involve substantial risk and may result in financial loss.',
  'Any charts, prices, examples, dashboards or performance illustrations shown on this website are for demonstration purposes only unless explicitly stated otherwise.',
  'Broker, exchange, market-data and API integrations are subject to availability, technical compatibility, terms of service and applicable laws/regulations.',
  'Users are responsible for their own trading decisions and should obtain independent professional advice where appropriate.',
];

export default function ImportantInfo() {
  return (
    <section
      id="important-info"
      className="scroll-mt-16 border-b border-slate-800/70 bg-[#04070f] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transparency & Disclosures"
          title="Important Information"
        />

        <div className="mt-10 rounded-3xl border border-slate-700/70 bg-[#070e1c]/95 p-6 shadow-[0_0_45px_-25px_rgba(0,229,255,0.28)] sm:p-9">
          <div className="space-y-5 text-base leading-relaxed text-slate-200">
            {IMPORTANT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 font-display text-base font-semibold text-[#00e5ff] transition-colors hover:text-[#00ff88]"
            >
              Contact us to understand the technical capabilities of SMTMATRIX.
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

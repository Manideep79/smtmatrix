import { BrandMark } from './Icons';
import { NAV_LINKS } from '../data/siteData';

const MARKET_TAGS = ['Forex', 'Crypto', 'Indian Markets', 'NSE/BSE', 'NIFTY', 'BANKNIFTY'];

export default function Footer() {
  return (
    <footer className="bg-[#03050b] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <a href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.12em] text-white">
                  SMT<span className="text-[#00ff88]">MATRIX</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00e5ff]">
                  Algo Developer
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Automate Your Trading Technology Across Global Markets. Software engineering for
              rule-based trading workflows and supported broker/exchange API integrations.
            </p>
          </div>

          {/* Footer Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-[#00ff88]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li><a href="/privacy-policy" className="text-slate-400 transition-colors hover:text-[#00ff88]">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="text-slate-400 transition-colors hover:text-[#00ff88]">Terms of Service</a></li>
              <li><a href="/risk-disclaimer" className="text-slate-400 transition-colors hover:text-[#00ff88]">Risk Disclaimer</a></li>
            </ul>
          </div>

          {/* Supported Market Coverage */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Market Focus
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {MARKET_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-800 bg-[#070d1a] px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-12 rounded-2xl border border-slate-800/80 bg-[#060b16] p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-slate-300">
            Technology/software services only. Not investment advice or a recommendation to buy or
            sell securities. Trading involves risk.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 SMTMATRIX. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">SMTMATRIX · Algo Developer</p>
        </div>
      </div>
    </footer>
  );
}

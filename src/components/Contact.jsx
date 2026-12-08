import { ArrowRightIcon, MessageIcon, SendIcon } from './Icons';
import AsyncBadge from './AsyncBadge';
import { GOOGLE_DEMO_FORM_URL } from '../data/siteData';

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || '';
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const telegramHandle = (import.meta.env.VITE_TELEGRAM_HANDLE || '').replace(/^@/, '').trim();

const WHATSAPP_PREFILL =
  "Hi SMTMATRIX, I'm interested in algo trading automation. Market: ___ | Strategy: ___";

export default function Contact({ headingLevel = 'h2' }) {
  const Heading = headingLevel;

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800/70 bg-[#050a14] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 h-80 w-80 rounded-full bg-[#00e5ff]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Contact Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#00e5ff]">
              Contact SMTMATRIX
            </span>

            <Heading className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Automate Your Trading Strategy?
            </Heading>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Tell us about your strategy and the trading workflow you want to automate.
            </p>

            <div className="mt-5">
              <AsyncBadge />
            </div>

            <div className="mt-7">
              <a
                href="/demo"
                className="glow-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide"
              >
                GET YOUR FREE SOFTWARE DEMO
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Direct Channels */}
            <div className="mt-8 space-y-4">
              <div className="glow-card rounded-2xl p-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00e5ff]">Email</p>
                {contactEmail ? (
                  <a className="mt-1.5 inline-block font-mono text-base font-semibold text-white hover:text-[#00e5ff]" href={`mailto:${contactEmail}`}>{contactEmail}</a>
                ) : (
                  <p className="mt-1.5 text-sm text-slate-400">Use the demo request form and we’ll get back to you.</p>
                )}
              </div>

              {whatsappNumber && (
                <div className="glow-card rounded-2xl p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00ff88]">
                    WhatsApp
                  </p>
                  <a
                    className="glow-btn-primary mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageIcon className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              )}

              {telegramHandle && (
                <div className="glow-card rounded-2xl p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00e5ff]">
                    Telegram
                  </p>
                  <a
                    className="glow-btn-secondary mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                    href={`https://t.me/${telegramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SendIcon className="h-4 w-4" />
                    Chat on Telegram
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Google Form CTA */}
          <div className="lg:col-span-7">
            <div className="glow-card flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-[#00e5ff]">
                Demo Request
              </span>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
                Submit your strategy details through our demo request form — it takes less than a
                minute and our team will respond via your preferred messaging channel.
              </p>
              <a
                href={GOOGLE_DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn-primary mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold tracking-wide"
              >
                OPEN DEMO REQUEST FORM
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <p className="mt-4 font-mono text-xs text-slate-400">
                Opens in a new tab · No phone calls required
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

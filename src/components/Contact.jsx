import { ArrowRightIcon } from './Icons';
import DemoRequestForm from './DemoRequestForm';

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || '';
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

export default function Contact() {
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

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Automate Your Trading Strategy?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Tell us about your strategy and the trading workflow you want to automate.
            </p>

            <div className="mt-7">
              <a
                href="/demo"
                className="glow-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide"
              >
                GET YOUR FREE SOFTWARE DEMO
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Direct Channels with Explicit Placeholders */}
            <div className="mt-8 space-y-4">
              <div className="glow-card rounded-2xl p-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00e5ff]">Email</p>
                {contactEmail ? (
                  <a className="mt-1.5 inline-block font-mono text-base font-semibold text-white hover:text-[#00e5ff]" href={`mailto:${contactEmail}`}>{contactEmail}</a>
                ) : (
                  <p className="mt-1.5 text-sm text-slate-400">Use the enquiry form and we’ll get back to you.</p>
                )}
              </div>

              <div className="glow-card rounded-2xl p-5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00ff88]">
                  WhatsApp
                </p>
                {whatsappNumber ? (
                  <a className="mt-1.5 inline-block font-mono text-base font-semibold text-white hover:text-[#00ff88]" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">{import.meta.env.VITE_WHATSAPP_NUMBER}</a>
                ) : (
                  <p className="mt-1.5 text-sm text-slate-400">WhatsApp contact details are not configured.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Shared Contact Form */}
          <div className="lg:col-span-7">
            <DemoRequestForm idPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}

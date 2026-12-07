import { MessageIcon } from './Icons';

export default function AsyncBadge({ className = '' }) {
  return (
    <div
      className={`inline-flex items-start gap-3 rounded-2xl border border-[#00e5ff]/30 bg-[#00e5ff]/[0.07] px-4 py-3 text-left ${className}`}
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88]">
        <MessageIcon className="h-4 w-4" />
      </span>
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00e5ff]">
          Global Async Support
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          No phone calls required. Strategy review, quoting, and onboarding handled smoothly via
          message across any time zone.
        </p>
      </div>
    </div>
  );
}

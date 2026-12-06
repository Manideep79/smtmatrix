export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/25 bg-[#0b1426]/80 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#00e5ff] ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
      )}
    </div>
  );
}

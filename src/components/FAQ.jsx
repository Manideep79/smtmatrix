import { useState } from 'react';
import SectionHeader from './SectionHeader';
import { ChevronDownIcon } from './Icons';
import { FAQS } from '../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-slate-800/70 bg-[#050a14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers about SMTMATRIX's software capabilities, supported markets, and integration process."
        />

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#00e5ff]/45 bg-[#081122] shadow-[0_0_28px_-14px_rgba(0,229,255,0.45)]'
                    : 'border-slate-800/90 bg-[#060c18] hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-[#00e5ff] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#00ff88]' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0">
                    <div className="border-t border-slate-800/80 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-[15px]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

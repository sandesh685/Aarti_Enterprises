import React from 'react';
import { MessageCircle, Info } from 'lucide-react';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

interface VariantCardData {
  id: 'silver' | 'golden';
  name: string;
  badge: string;
  imageSrc: string;
  description: string;
  chartSummary: string;
  accentClass: string;
}

const VARIANTS: VariantCardData[] = [
  {
    id: 'silver',
    name: 'Silver Series',
    badge: 'Shown on Packaging Chart',
    imageSrc: '/images/studio/silver-series-chart.png',
    description:
      'Displayed on the left half of the supplied packaging chart as "Silver Series", illustrating 2mm silvery-finish stud options.',
    chartSummary: 'Chart references include 2mm Silvery styles (April white, Peas, AB diamond, and colour options).',
    accentClass: 'bg-slate-100 text-[#102D55] border-slate-300',
  },
  {
    id: 'golden',
    name: 'Golden Series',
    badge: 'Shown on Packaging Chart',
    imageSrc: '/images/studio/golden-series-chart.png',
    description:
      'Displayed on the right half of the supplied packaging chart as "Golden Series", illustrating 2mm gilded-finish stud options.',
    chartSummary: 'Chart references include 2mm Gilded styles (April white, Peas, AB diamond, and colour options).',
    accentClass: 'bg-[#E9C65A]/25 text-[#102D55] border-[#E9C65A]/60',
  },
];

export const VariantsSection: React.FC = () => {
  return (
    <section id="variants" className="bg-[#F3F6FB] py-16 sm:py-24 border-y border-[#102D55]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
            Packaging Chart Reference
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
            Explore Available Product Series
          </h2>
          <p className="text-base text-[#102D55]/75">
            The supplied box back panel presents two series options. Actual current stock and
            individual style availability should be confirmed directly with Aarti Enterprises.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {VARIANTS.map((variant) => {
            const whatsappUrl = buildWhatsAppUrl(
              `Hello Aarti Enterprises,\n\nI would like to check current stock availability and wholesale pricing for the Disposable Nostril Piercing Tool — ${variant.name}.`
            );

            return (
              <article
                key={variant.id}
                className="rounded-3xl bg-white border border-[#102D55]/10 overflow-hidden shadow-card hover:shadow-elevated transition-all duration-200 flex flex-col"
              >
                {/* Cropped Real Packaging Reference */}
                <div className="relative bg-[#F3F6FB] aspect-[4/3] overflow-hidden border-b border-[#102D55]/10">
                  <img
                    src={variant.imageSrc}
                    alt={`${variant.name} reference panel from the original product packaging chart`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold backdrop-blur-xs ${variant.accentClass}`}
                    >
                      {variant.badge}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-[#102D55]">
                        {variant.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#1765B5] bg-[#1765B5]/10 px-3 py-1 rounded-full">
                        2mm Chart Shown
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#102D55]/80 leading-relaxed">
                      {variant.description}
                    </p>
                    <p className="text-xs text-[#102D55]/70 bg-[#F3F6FB] rounded-xl p-3 border border-[#102D55]/5">
                      {variant.chartSummary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-2 text-xs text-[#102D55]/70">
                      <Info className="w-4 h-4 text-[#1765B5] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Stock varies by batch. Please confirm current style availability before
                        placing an order.
                      </span>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackCtaClick({
                          action: 'whatsapp_click',
                          section: 'variants',
                          label: `Check Availability - ${variant.name}`,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-sm px-6 py-3.5 transition-colors shadow-xs"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
                      Check Availability
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

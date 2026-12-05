import React from 'react';
import { Award, MessageSquare, Boxes } from 'lucide-react';
import { BUSINESS_INFO } from '../config/productConfig';

const TRUST_CARDS = [
  {
    icon: Award,
    title: 'Product Supply Experience',
    description:
      'Over 3 years of hands-on experience selling and supplying the Disposable Nostril Piercing Tool to business and retail buyers.',
    tag: '3+ Years Experience',
  },
  {
    icon: MessageSquare,
    title: 'Direct Business Communication',
    description:
      'Speak directly with Aarti Enterprises on WhatsApp or phone for clear product details, packaging clarity, and prompt enquiry responses.',
    tag: 'Direct Supplier Contact',
  },
  {
    icon: Boxes,
    title: 'Wholesale Enquiry Support',
    description:
      'Dedicated enquiry handling for piercing studios, beauty businesses, jewellery shops, retailers, and bulk distributors.',
    tag: 'Wholesale & Retail',
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section className="bg-[#F3F6FB] py-16 sm:py-20 border-b border-[#102D55]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#102D55]/10 px-4 py-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#E9C65A]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#102D55]">
              {BUSINESS_INFO.experienceHeadline}
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
            Experience That Builds Business Connections
          </h2>

          <p className="text-base sm:text-lg text-[#102D55]/75 leading-relaxed">
            {BUSINESS_INFO.experienceSummary}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group rounded-2xl bg-white border border-[#102D55]/10 p-7 shadow-card hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#102D55]/[0.06] text-[#1765B5] flex items-center justify-center group-hover:bg-[#102D55] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8D123B] bg-[#8D123B]/[0.07] px-3 py-1 rounded-full">
                    0{index + 1} • {card.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#102D55] mb-2.5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#102D55]/75 leading-relaxed">{card.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

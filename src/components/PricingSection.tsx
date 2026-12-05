import React from 'react';
import { Tag, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

export const PricingSection: React.FC = () => {
  const quoteUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nPlease share your current wholesale pricing and availability details for the Disposable Nostril Piercing Tool.'
  );

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#102D55]/15 bg-gradient-to-br from-[#F3F6FB] to-white p-8 sm:p-12 text-center shadow-card">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#102D55] text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-5">
            <Tag className="w-3.5 h-3.5 text-[#E9C65A]" aria-hidden="true" />
            Direct Business Quotation
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102D55] tracking-tight">
            Wholesale Pricing Available on Enquiry
          </h2>

          <p className="mt-3 text-base text-[#102D55]/75 max-w-2xl mx-auto leading-relaxed">
            Contact Aarti Enterprises for current product pricing based on quantity and
            availability.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCtaClick({
                  action: 'whatsapp_click',
                  section: 'pricing',
                  label: 'REQUEST WHOLESALE QUOTE',
                })
              }
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-sm tracking-wide px-7 py-4 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
              REQUEST WHOLESALE QUOTE
            </a>

            <a
              href="#wholesale-enquiry"
              onClick={() =>
                trackCtaClick({
                  action: 'scroll_to_form',
                  section: 'pricing',
                  label: 'USE ENQUIRY FORM',
                })
              }
              className="inline-flex items-center rounded-xl border border-[#102D55]/20 bg-white hover:bg-[#F3F6FB] text-[#102D55] font-semibold text-sm px-6 py-4 transition-colors"
            >
              Use Wholesale Enquiry Form
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

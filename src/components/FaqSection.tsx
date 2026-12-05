import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '1. What is the product name?',
    answer:
      'The supplied product packaging identifies the item as the Disposable Nostril Piercing Tool (also marked "UPGRADE" and "Disposable manual punch" on the box).',
  },
  {
    question: '2. What variants are shown?',
    answer:
      'The supplied packaging back panel shows two series columns: Silver Series and Golden Series. Please contact Aarti Enterprises to confirm which specific styles are currently in stock.',
  },
  {
    question: '3. What size is displayed on the packaging?',
    answer:
      'The variant chart on the supplied box displays "2mm" across the Silver Series and Golden Series options. Please contact Aarti Enterprises for confirmation regarding current batches.',
  },
  {
    question: '4. How many devices are included in one box?',
    answer:
      'The supplied photograph shows two devices in individual blister-style packs for reference, which does not confirm total box quantity. Please contact Aarti Enterprises for confirmation.',
  },
  {
    question: '5. Is wholesale supply available?',
    answer:
      'Yes. Aarti Enterprises handles wholesale, retail, and business supply enquiries for piercing studios, beauty businesses, jewellery retailers, shops, and distributors.',
  },
  {
    question: '6. How can I enquire about pricing?',
    answer:
      'Wholesale and retail pricing is shared on enquiry based on quantity and current availability. Use the Wholesale Enquiry form on this page or message Aarti Enterprises directly on WhatsApp at +91 90499 31713.',
  },
  {
    question: '7. What is the business location?',
    answer:
      'Aarti Enterprises is located at Near Walunj Hospital, Opposite Court, Shirur, Pune, Maharashtra, India.',
  },
  {
    question: '8. Is the product compatible with ear piercing?',
    answer:
      'The supplied product box identifies this item specifically as a Nostril Piercing Tool. We do not claim ear-piercing compatibility without manufacturer confirmation. Please contact Aarti Enterprises for confirmation.',
  },
  {
    question: '9. What documentation is available?',
    answer:
      'Please contact Aarti Enterprises for confirmation regarding available product specifications, packaging documentation, or applicable regulatory details before purchasing.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-[#F3F6FB] py-16 sm:py-24 border-t border-[#102D55]/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
            Clear &amp; Transparent Answers
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-[#102D55]/75">
            Key questions answered directly from verified business and packaging details.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white border border-[#102D55]/10 shadow-xs overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-[#F3F6FB]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1765B5]"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#102D55]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1765B5] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#102D55]/80 leading-relaxed border-t border-[#102D55]/5"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

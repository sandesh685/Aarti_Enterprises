import React from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  FileText,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { BUSINESS_INFO } from '../config/productConfig';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

const REASONS = [
  {
    icon: CheckCircle2,
    text: '3+ years of product-selling experience with the Disposable Nostril Piercing Tool',
  },
  {
    icon: MessageCircle,
    text: 'Direct WhatsApp communication with the business (+91 90499 31713)',
  },
  {
    icon: FileText,
    text: 'Clear product information assistance based on actual supplied stock',
  },
  {
    icon: Truck,
    text: 'Dedicated wholesale and retail enquiry facility for business buyers',
  },
  {
    icon: MapPin,
    text: `Local business presence in ${BUSINESS_INFO.shortLocation}`,
  },
];

export const WhyContactSection: React.FC = () => {
  const contactUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nI would like to connect regarding product availability and pricing for the Disposable Nostril Piercing Tool.'
  );

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#102D55] text-white overflow-hidden shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#E9C65A]">
                  Why Contact Aarti Enterprises?
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Your Product Enquiry Starts Here
                </h2>
              </div>

              <p className="text-base text-blue-100/90 leading-relaxed max-w-xl">
                Whether you are exploring the product for your business or enquiring about bulk
                supply, connect with Aarti Enterprises for current availability and pricing
                information.
              </p>

              <ul className="space-y-3.5 pt-1">
                {REASONS.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <li key={reason.text} className="flex items-start gap-3">
                      <Icon
                        className="w-5 h-5 text-[#E9C65A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-[15px] text-white/95">{reason.text}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <a
                  href={contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCtaClick({
                      action: 'whatsapp_click',
                      section: 'why_contact',
                      label: 'CONTACT OUR BUSINESS',
                    })
                  }
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white font-semibold text-sm tracking-wide px-6 py-4 shadow-md transition-colors"
                >
                  CONTACT OUR BUSINESS
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#wholesale-enquiry"
                  onClick={() =>
                    trackCtaClick({
                      action: 'scroll_to_form',
                      section: 'why_contact',
                      label: 'FILL WHOLESALE FORM',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm px-6 py-4 transition-colors"
                >
                  Open Enquiry Form
                </a>
              </div>
            </div>

            {/* Right Studio Visual */}
            <div className="lg:col-span-5 bg-[#0B203D] p-6 sm:p-8 flex items-center justify-center">
              <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                <img
                  src="/images/studio/studio-blue-composition.jpg"
                  alt="Aarti Enterprises Disposable Nostril Piercing Tool box and device in blue studio lighting"
                  loading="lazy"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

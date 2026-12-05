import React from 'react';
import { MapPin, MessageCircle, Phone, Building2 } from 'lucide-react';
import { BUSINESS_INFO } from '../config/productConfig';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

export const ContactSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nI would like to connect regarding your Disposable Nostril Piercing Tool.'
  );

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
            Contact &amp; Business Location
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
            Connect With {BUSINESS_INFO.name}
          </h2>
          <p className="text-base text-[#102D55]/75">
            Reach out directly via WhatsApp or phone for wholesale enquiries, stock confirmation,
            and product information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Business Details Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F3F6FB] border border-[#102D55]/10 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#102D55] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6 text-[#E9C65A]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1765B5]">
                    Business Name
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#102D55] mt-0.5">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-sm text-[#102D55]/75 mt-1">
                    {BUSINESS_INFO.experienceHeadline} • Wholesale &amp; Retail Product Enquiries
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#102D55]/10 text-[#1765B5] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1765B5]">
                    Business Address
                  </p>
                  <p className="text-base font-semibold text-[#102D55] mt-0.5 leading-relaxed">
                    Near Walunj Hospital, Opposite Court,
                    <br />
                    Shirur, Pune, Maharashtra, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#102D55]/10 text-[#8D123B] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1765B5]">
                    WhatsApp &amp; Contact Number
                  </p>
                  <p className="font-display text-xl font-bold text-[#102D55] mt-0.5">
                    {BUSINESS_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCtaClick({
                    action: 'whatsapp_click',
                    section: 'contact',
                    label: 'WHATSAPP BUTTON',
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white font-semibold text-sm px-6 py-4 shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Message on WhatsApp
              </a>

              <a
                href={BUSINESS_INFO.telUrl}
                onClick={() =>
                  trackCtaClick({
                    action: 'phone_click',
                    section: 'contact',
                    label: 'PHONE CALL BUTTON',
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-sm px-6 py-4 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
                Call {BUSINESS_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Location Summary Card (No unverified GPS coordinates or guessed map pin) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#102D55] text-white p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#E9C65A]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Shirur, Pune District
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug">
                Local Presence in Shirur, Maharashtra
              </h3>
              <p className="text-sm text-blue-100/85 leading-relaxed">
                Visit or message Aarti Enterprises at our Shirur business address (Near Walunj
                Hospital, Opposite Court) for direct enquiries regarding the Disposable Nostril
                Piercing Tool.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-2 text-sm">
              <p className="font-semibold text-white">Landmark Reference</p>
              <p className="text-blue-100/90">Near Walunj Hospital, Opposite Court, Shirur</p>
              <p className="text-xs text-blue-200/80 pt-1">
                Please contact us on WhatsApp before visiting to confirm stock availability and
                business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

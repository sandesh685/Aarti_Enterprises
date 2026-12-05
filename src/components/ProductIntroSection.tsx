import React from 'react';
import { MessageCircle, Info } from 'lucide-react';
import { PRODUCT_SPECS } from '../config/productConfig';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

export const ProductIntroSection: React.FC = () => {
  const enquiryUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nI would like to know more about the Disposable Nostril Piercing Tool, including box quantity, available variants, and wholesale pricing.'
  );

  return (
    <section id="product-details" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Split-Screen Left: Visuals */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl studio-grid-bg border border-[#102D55]/10 p-4 sm:p-5 shadow-card">
              <div className="rounded-2xl overflow-hidden bg-white aspect-[4/3] border border-[#102D55]/5">
                <img
                  src="/images/studio/studio-box-front.jpg"
                  alt="Disposable Nostril Piercing Tool UPGRADE outer product box on studio surface"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F3F6FB] border border-[#102D55]/10 p-3">
                <div className="rounded-xl overflow-hidden bg-white aspect-[4/3]">
                  <img
                    src="/images/original/05_two_blister_packs.webp"
                    alt="Two individually packaged devices in clear blister packs"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#102D55]">
                  Blister-Packaged Devices
                </p>
              </div>

              <div className="rounded-2xl bg-[#F3F6FB] border border-[#102D55]/10 p-3">
                <div className="rounded-xl overflow-hidden bg-white aspect-[4/3]">
                  <img
                    src="/images/original/02_box_back_variant_chart.webp"
                    alt="Packaging back panel displaying Silver Series and Golden Series 2mm variant chart"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-[#102D55]">
                  Silver &amp; Golden Series Chart
                </p>
              </div>
            </div>
          </div>

          {/* Split-Screen Right: Details & Configurable Specifications */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
                Product Introduction
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
                Get to Know Our Product
              </h2>
              <p className="text-base font-semibold text-[#8D123B]">
                Disposable Nostril Piercing Tool
              </p>
            </div>

            <p className="text-base text-[#102D55]/80 leading-relaxed">
              The supplied product packaging identifies this as a manually operated disposable
              nostril piercing tool. The product is presented in blister-style packaging, with
              Silver and Golden Series shown on the supplied box.
            </p>

            {/* Verified & Configurable Packaging Details Table */}
            <div className="rounded-2xl border border-[#102D55]/10 bg-[#F3F6FB]/60 overflow-hidden">
              <div className="px-5 py-3.5 bg-[#102D55] text-white flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Product &amp; Packaging Reference
                </span>
                <span className="text-[11px] text-blue-200">Verified Details</span>
              </div>
              <dl className="divide-y divide-[#102D55]/10">
                {PRODUCT_SPECS.slice(0, 6).map((spec) => (
                  <div
                    key={spec.label}
                    className="px-5 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                  >
                    <dt className="sm:col-span-5 font-semibold text-[#102D55]">{spec.label}</dt>
                    <dd className="sm:col-span-7 text-[#102D55]/80">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-[#F3F6FB] border border-[#1765B5]/20 p-3.5 text-xs text-[#102D55]/80">
              <Info className="w-4 h-4 text-[#1765B5] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Note: The supplied photograph shows two blister-packaged devices for illustration.
                Exact box unit count, weight confirmation, and current stock should be confirmed
                with Aarti Enterprises prior to ordering.
              </span>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCtaClick({
                    action: 'whatsapp_click',
                    section: 'product_intro',
                    label: 'PRODUCT ENQUIRY',
                  })
                }
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-sm px-6 py-3.5 shadow-sm transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
                Enquire About This Product
              </a>

              <a
                href="#wholesale-enquiry"
                onClick={() =>
                  trackCtaClick({
                    action: 'scroll_to_form',
                    section: 'product_intro',
                    label: 'WHOLESALE QUOTE FORM',
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#102D55]/20 bg-white hover:bg-[#F3F6FB] text-[#102D55] font-semibold text-sm px-6 py-3.5 transition-colors"
              >
                Request Wholesale Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { MessageCircle, ArrowRight, CheckCircle2, Sparkles, PackageCheck } from 'lucide-react';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

const TRUST_INDICATORS = [
  '3+ Years of Product-Selling Experience',
  'Product Information & Support',
  'Silver & Golden Series Shown',
  'Wholesale Enquiries Welcome',
];

export const HeroSection: React.FC = () => {
  const heroWhatsappUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nI would like product details, current availability, and wholesale pricing for the Disposable Nostril Piercing Tool.'
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#102D55]/5"
    >
      {/* Subtle Architectural Backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-gradient-to-b from-[#F3F6FB] via-[#F3F6FB]/50 to-white"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#102D55]/[0.06] border border-[#102D55]/10 px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-[#8D123B]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#102D55]">
                AARTI ENTERPRISES | ESTABLISHED PRODUCT SUPPLIER
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#102D55] leading-[1.12] tracking-tight">
                Professional Disposable Nostril Piercing Tool
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-[#1765B5] leading-snug">
                Product Supply You Can Connect With. Wholesale Enquiries Made Simple.
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-[#102D55]/75 leading-relaxed max-w-xl">
              Explore the Disposable Nostril Piercing Tool supplied by Aarti Enterprises, Shirur.
              Discover product details, packaging, available variants and wholesale enquiry options.
            </p>

            {/* Trust Indicators Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {TRUST_INDICATORS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-white border border-[#102D55]/10 px-3.5 py-2.5 shadow-xs"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#1765B5] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[13px] font-medium text-[#102D55]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCtaClick({
                    action: 'whatsapp_click',
                    section: 'hero',
                    label: 'ENQUIRE ON WHATSAPP',
                  })
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white font-semibold text-sm tracking-wide px-6 py-4 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                ENQUIRE ON WHATSAPP
              </a>

              <a
                href="#product-details"
                onClick={() =>
                  trackCtaClick({
                    action: 'explore_click',
                    section: 'hero',
                    label: 'EXPLORE PRODUCT',
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#F3F6FB] text-[#102D55] border border-[#102D55]/20 font-semibold text-sm tracking-wide px-6 py-4 transition-all duration-200"
              >
                EXPLORE PRODUCT
                <ArrowRight className="w-4 h-4 text-[#1765B5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Product Studio Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl studio-grid-bg border border-[#102D55]/10 p-4 sm:p-6 shadow-elevated">
              {/* Studio Header Tag */}
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102D55]/80">
                  <PackageCheck className="w-4 h-4 text-[#1765B5]" aria-hidden="true" />
                  Actual Product Presentation
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 border border-[#102D55]/10 px-3 py-1 text-[11px] font-semibold text-[#102D55]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E9C65A]" aria-hidden="true" />
                  Manually Operated Tool
                </span>
              </div>

              {/* Main Studio Image */}
              <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/3] border border-[#102D55]/5">
                <img
                  src="/images/studio/studio-tool-hero.jpg"
                  alt="Disposable Nostril Piercing Tool manual punch device with translucent teal collar and white frame arm"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  loading="eager"
                />
              </div>

              {/* Secondary Mini Strip */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-2xl bg-white/95 border border-[#102D55]/10 p-3">
                  <img
                    src="/images/original/01_front_product_box.webp"
                    alt="Original Nostril Piercing Tool Upgrade outer product box"
                    className="w-14 h-12 rounded-lg object-cover shrink-0 border border-[#102D55]/10"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#102D55] truncate">Supplied Packaging</p>
                    <p className="text-[11px] text-[#102D55]/70 truncate">
                      Nostril Piercing Tool Box
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/95 border border-[#102D55]/10 p-3">
                  <img
                    src="/images/original/05_two_blister_packs.webp"
                    alt="Two sealed blister-packaged disposable nostril piercing tools"
                    className="w-14 h-12 rounded-lg object-cover shrink-0 border border-[#102D55]/10"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#102D55] truncate">Blister Format</p>
                    <p className="text-[11px] text-[#102D55]/70 truncate">
                      Silver &amp; Golden Series
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

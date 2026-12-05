import React from 'react';
import {
  Hand,
  Package,
  Sparkles,
  CircleDot,
  Layers,
  Headphones,
} from 'lucide-react';

const PRODUCT_FEATURES = [
  {
    icon: Hand,
    title: 'Manual Operating Mechanism',
    description:
      'Packaging identifies the device as a manually operated disposable punch tool designed for controlled handling.',
  },
  {
    icon: Package,
    title: 'Disposable-Style Packaging',
    description:
      'Each device is presented in an individual clear blister-style pack as shown in the supplied product photographs.',
  },
  {
    icon: Sparkles,
    title: 'Silver Series Shown',
    description:
      'The supplied box chart displays 15 Silvery 2mm style references under the Silver Series column.',
  },
  {
    icon: CircleDot,
    title: 'Golden Series Shown',
    description:
      'The supplied box chart displays 15 Gilded 2mm style references under the Golden Series column.',
  },
  {
    icon: Layers,
    title: 'Compact Product Presentation',
    description:
      'Lightweight, compact form factor suited for organised retail counters, studio storage, and wholesale packing.',
  },
  {
    icon: Headphones,
    title: 'Product Enquiry Support',
    description:
      'Direct WhatsApp communication with Aarti Enterprises to confirm current availability, pack quantities, and pricing.',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-[#F3F6FB] py-16 sm:py-20 border-y border-[#102D55]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B5]">
            Verified Packaging Highlights
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
            Key Product Characteristics
          </h2>
          <p className="text-base text-[#102D55]/75">
            Factual product details drawn directly from the supplied packaging and physical product
            photographs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl bg-white border border-[#102D55]/10 p-6 shadow-card hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1765B5]/10 text-[#1765B5] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[#102D55] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#102D55]/75 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

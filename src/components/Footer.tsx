import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../config/productConfig';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102D55] text-white pt-14 pb-24 lg:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Product Information Disclaimer */}
        <div className="rounded-2xl bg-white/[0.07] border border-white/15 p-5 flex items-start gap-3.5">
          <ShieldAlert className="w-5 h-5 text-[#E9C65A] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs text-blue-100/90 leading-relaxed">
            <strong className="text-white font-semibold">Product Information Disclaimer:</strong>{' '}
            This website is an enquiry-focused product catalogue for the{' '}
            {BUSINESS_INFO.productName} supplied by {BUSINESS_INFO.name}. Displayed product details
            reflect the supplied packaging and photographs. Unconfirmed specifications, box
            quantities, stock status, pricing, and applicable regulatory or safety documentation must
            be confirmed directly with {BUSINESS_INFO.name} before purchase. Piercing tools should
            only be handled in accordance with applicable professional requirements.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo light />
            <p className="text-sm text-blue-100/85 leading-relaxed max-w-sm">
              {BUSINESS_INFO.productName} supplier with {BUSINESS_INFO.experienceHeadline}. Direct
              wholesale and retail enquiries via WhatsApp.
            </p>
            <div className="text-xs text-blue-200/85 space-y-1">
              <p>{BUSINESS_INFO.address}</p>
              <p>
                WhatsApp:{' '}
                <a
                  href={BUSINESS_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E9C65A] hover:underline font-semibold"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#E9C65A]">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-blue-100/90">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#product-details" className="hover:text-white transition-colors">
                  Product
                </a>
              </li>
              <li>
                <a href="#product-gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#variants" className="hover:text-white transition-colors">
                  Variants
                </a>
              </li>
              <li>
                <a href="#wholesale-enquiry" className="hover:text-white transition-colors">
                  Wholesale Enquiry
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors text-left"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Enquiry Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#E9C65A]">
              Business Enquiries
            </h3>
            <p className="text-xs text-blue-100/80 leading-relaxed">
              Serving piercing studios, beauty businesses, jewellery retailers, shops, and
              wholesale distributors.
            </p>
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/75">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
};

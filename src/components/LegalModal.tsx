import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BUSINESS_INFO } from '../config/productConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A1A33]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-[#102D55]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#F3F6FB] border-b border-[#102D55]/10 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#102D55]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl bg-white border border-[#102D55]/15 text-[#102D55] hover:bg-[#102D55] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-sm text-[#102D55]/80 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                <strong>{BUSINESS_INFO.name}</strong> ({BUSINESS_INFO.address}) operates this
                website as a product information and wholesale enquiry portal for the{' '}
                {BUSINESS_INFO.productName}.
              </p>
              <h3 className="font-display font-bold text-[#102D55]">1. Enquiry Information</h3>
              <p>
                Information you enter into the Wholesale Enquiry form (such as your name, business
                name, mobile number, city, customer type, quantity interest, and message) is used
                solely in your browser to compose a WhatsApp enquiry message addressed to{' '}
                {BUSINESS_INFO.whatsappDisplay}. This website does not store form submissions in a
                background database.
              </p>
              <h3 className="font-display font-bold text-[#102D55]">2. Third-Party Services</h3>
              <p>
                Clicking WhatsApp enquiry links redirects you to WhatsApp (a third-party messaging
                platform governed by its own privacy policy). No third-party advertising trackers
                are active on this site.
              </p>
              <h3 className="font-display font-bold text-[#102D55]">3. Contact</h3>
              <p>
                For privacy questions, contact {BUSINESS_INFO.name} at{' '}
                {BUSINESS_INFO.whatsappDisplay}.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the website of <strong>{BUSINESS_INFO.name}</strong>. By accessing this
                website, you acknowledge the following terms:
              </p>
              <h3 className="font-display font-bold text-[#102D55]">
                1. Informational &amp; Enquiry Purpose
              </h3>
              <p>
                This website provides product presentation and facilitates direct wholesale and
                retail enquiries via WhatsApp. It does not process online payments or constitute a
                binding offer of sale.
              </p>
              <h3 className="font-display font-bold text-[#102D55]">
                2. Availability, Specifications &amp; Pricing
              </h3>
              <p>
                Variant series (Silver Series and Golden Series), box quantities, specifications,
                and wholesale pricing are subject to current stock availability and direct
                confirmation with {BUSINESS_INFO.name}.
              </p>
              <h3 className="font-display font-bold text-[#102D55]">
                3. Compliance &amp; Intended Use
              </h3>
              <p>
                Buyers and professional businesses are responsible for confirming applicable local
                professional requirements, regulatory classifications, and product documentation
                prior to purchase or use.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F3F6FB] border-t border-[#102D55]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

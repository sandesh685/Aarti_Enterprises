import React from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const quickWhatsappUrl = buildWhatsAppUrl(
    'Hello Aarti Enterprises,\n\nI would like to enquire about the Disposable Nostril Piercing Tool.'
  );

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <a
        href={quickWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackCtaClick({
            action: 'whatsapp_click',
            section: 'floating_button',
            label: 'FLOATING WHATSAPP',
          })
        }
        aria-label="Chat with Aarti Enterprises on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-sm px-5 py-3.5 shadow-elevated border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
        <MessageCircle className="w-5 h-5 text-[#E9C65A]" aria-hidden="true" />
        <span>WhatsApp Enquiry</span>
      </a>

      {/* Mobile Sticky Bottom Enquiry Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#102D55]/15 px-3 py-2.5 shadow-[0_-8px_24px_rgba(16,45,85,0.08)]">
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <a
            href={quickWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackCtaClick({
                action: 'whatsapp_click',
                section: 'mobile_sticky_bar',
                label: 'WHATSAPP',
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white font-semibold text-xs uppercase tracking-wider py-3 px-3 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="#wholesale-enquiry"
            onClick={() =>
              trackCtaClick({
                action: 'scroll_to_form',
                section: 'mobile_sticky_bar',
                label: 'GET QUOTE',
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white font-semibold text-xs uppercase tracking-wider py-3 px-3 transition-colors"
          >
            Get Quote
            <ArrowUpRight className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
};

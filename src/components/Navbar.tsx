import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { trackCtaClick } from '../utils/analytics';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Product Details', href: '#product-details' },
  { label: 'Product Gallery', href: '#product-gallery' },
  { label: 'Variants', href: '#variants' },
  { label: 'Wholesale Enquiry', href: '#wholesale-enquiry' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (label: string) => {
    setMobileMenuOpen(false);
    trackCtaClick({ action: 'nav_click', section: 'navbar', label });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#102D55]/10 shadow-sm'
          : 'bg-white/90 backdrop-blur-sm border-b border-[#102D55]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px]">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.label)}
                className="text-sm font-medium text-[#102D55]/80 hover:text-[#1765B5] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#wholesale-enquiry"
              onClick={() =>
                trackCtaClick({
                  action: 'cta_click',
                  section: 'navbar',
                  label: 'GET WHOLESALE QUOTE',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              GET WHOLESALE QUOTE
              <ArrowUpRight className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#102D55]/15 text-[#102D55] hover:bg-[#F3F6FB] transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-t border-[#102D55]/10 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.label)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-[#102D55] hover:bg-[#F3F6FB] hover:text-[#1765B5] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#102D55]/10">
              <a
                href="#wholesale-enquiry"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackCtaClick({
                    action: 'cta_click',
                    section: 'mobile_navbar',
                    label: 'GET WHOLESALE QUOTE',
                  });
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#102D55] hover:bg-[#1765B5] text-white text-sm font-semibold tracking-wider uppercase px-5 py-3.5 transition-colors"
              >
                GET WHOLESALE QUOTE
                <ArrowUpRight className="w-4 h-4 text-[#E9C65A]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

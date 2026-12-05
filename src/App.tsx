import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ProductIntroSection } from './components/ProductIntroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { GallerySection } from './components/GallerySection';
import { VariantsSection } from './components/VariantsSection';
import { WhyContactSection } from './components/WhyContactSection';
import { WholesaleEnquirySection } from './components/WholesaleEnquirySection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalModal, LegalDocType } from './components/LegalModal';

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102D55]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#102D55] focus:px-4 focus:py-2 focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Section 1: Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Section 2: Hero */}
        <HeroSection />

        {/* Section 3: Trust & Experience */}
        <TrustSection />

        {/* Section 4: Product Introduction */}
        <ProductIntroSection />

        {/* Section 5: Product Features */}
        <FeaturesSection />

        {/* Section 6: Product Image Gallery + Lightbox */}
        <GallerySection />

        {/* Section 7: Available Product Variants */}
        <VariantsSection />

        {/* Section 8: Why Contact Aarti Enterprises? */}
        <WhyContactSection />

        {/* Section 9: Wholesale Enquiry Form */}
        <WholesaleEnquirySection />

        {/* Section 10: Pricing & Bulk Enquiry */}
        <PricingSection />

        {/* Section 11: FAQ Accordion */}
        <FaqSection />

        {/* Section 12: Contact & Business Location */}
        <ContactSection />
      </main>

      {/* Section 13: Footer & Disclaimer */}
      <Footer onOpenLegal={setLegalDoc} />

      {/* Conversion Helpers */}
      <FloatingWhatsApp />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;

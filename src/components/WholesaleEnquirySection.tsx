import React, { useState } from 'react';
import { Send, AlertCircle, ExternalLink, Copy, Check } from 'lucide-react';
import {
  CUSTOMER_TYPES,
  QUANTITY_OPTIONS,
  BUSINESS_INFO,
} from '../config/productConfig';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/analytics';

interface FormState {
  name: string;
  businessName: string;
  mobile: string;
  city: string;
  customerType: string;
  quantity: string;
  message: string;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  mobile?: string;
  city?: string;
  customerType?: string;
  quantity?: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  businessName: '',
  mobile: '',
  city: '',
  customerType: '',
  quantity: '',
  message: '',
};

export const WholesaleEnquirySection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [popupStatus, setPopupStatus] = useState<'idle' | 'opened' | 'blocked'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business or shop name.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number (e.g. 9876543210).';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city or town.';
    }
    if (!form.customerType) {
      nextErrors.customerType = 'Please select your business / customer type.';
    }
    if (!form.quantity) {
      nextErrors.quantity = 'Please select an approximate required quantity.';
    }
    return nextErrors;
  };

  const formatWhatsAppMessage = (data: FormState): string => {
    return [
      'Hello Aarti Enterprises,',
      '',
      'I am interested in your Disposable Nostril Piercing Tool.',
      '',
      `Name: ${data.name.trim()}`,
      `Business Name: ${data.businessName.trim()}`,
      `Mobile: ${data.mobile.trim()}`,
      `City: ${data.city.trim()}`,
      `Customer Type: ${data.customerType}`,
      `Required Quantity: ${data.quantity}`,
      `Message: ${data.message.trim() || 'Not specified'}`,
      '',
      'Please share product specifications, current availability and wholesale pricing.',
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPopupStatus('idle');
      return;
    }

    const formattedText = formatWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(formattedText);
    setPreparedMessage(formattedText);
    setPreparedUrl(whatsappUrl);

    trackCtaClick({
      action: 'wholesale_form_submit',
      section: 'wholesale_enquiry',
      label: `${form.customerType} | ${form.quantity}`,
    });

    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (openedWindow) {
      setPopupStatus('opened');
    } else {
      // Do not display a fake success message if the browser blocked the WhatsApp window
      setPopupStatus('blocked');
    }
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="wholesale-enquiry"
      className="bg-[#F3F6FB] py-16 sm:py-24 border-y border-[#102D55]/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#8D123B]">
                Wholesale &amp; Bulk Enquiry
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D55] tracking-tight">
                Looking for Wholesale Product Supply?
              </h2>
              <p className="text-base text-[#102D55]/80 leading-relaxed">
                Connect with Aarti Enterprises to enquire about product availability, quantities
                and wholesale quotations.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#102D55]/10 p-6 space-y-4 shadow-card">
              <h3 className="font-display text-base font-bold text-[#102D55]">
                Who Commonly Enquires?
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-[#102D55]/80">
                {CUSTOMER_TYPES.map((type) => (
                  <li key={type} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1765B5]" aria-hidden="true" />
                    {type}
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#102D55]/10 text-xs text-[#102D55]/70">
                Submitting this form formats your details into a ready-to-send WhatsApp message to{' '}
                <strong className="text-[#102D55]">{BUSINESS_INFO.whatsappDisplay}</strong>.
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white border border-[#102D55]/10 p-6 sm:p-8 lg:p-10 shadow-elevated space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    Name <span className="text-[#8D123B]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#102D55] placeholder:text-[#102D55]/40 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Business / Shop Name */}
                <div>
                  <label
                    htmlFor="enquiry-business"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    Business / Shop Name <span className="text-[#8D123B]">*</span>
                  </label>
                  <input
                    id="enquiry-business"
                    name="businessName"
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                    placeholder="e.g. Shree Jewellers / Studio"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'error-business' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#102D55] placeholder:text-[#102D55]/40 focus:outline-none focus:ring-2 ${
                      errors.businessName
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  />
                  {errors.businessName && (
                    <p
                      id="error-business"
                      className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.businessName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    Mobile Number <span className="text-[#8D123B]">*</span>
                  </label>
                  <input
                    id="enquiry-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    placeholder="e.g. 9876543210"
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#102D55] placeholder:text-[#102D55]/40 focus:outline-none focus:ring-2 ${
                      errors.mobile
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  />
                  {errors.mobile && (
                    <p
                      id="error-mobile"
                      className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label
                    htmlFor="enquiry-city"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    City <span className="text-[#8D123B]">*</span>
                  </label>
                  <input
                    id="enquiry-city"
                    name="city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="e.g. Pune / Shirur / Nashik"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'error-city' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#102D55] placeholder:text-[#102D55]/40 focus:outline-none focus:ring-2 ${
                      errors.city
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  />
                  {errors.city && (
                    <p id="error-city" className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.city}
                    </p>
                  )}
                </div>

                {/* Customer Type */}
                <div>
                  <label
                    htmlFor="enquiry-customer-type"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    Customer Type <span className="text-[#8D123B]">*</span>
                  </label>
                  <select
                    id="enquiry-customer-type"
                    name="customerType"
                    required
                    value={form.customerType}
                    onChange={(e) => handleFieldChange('customerType', e.target.value)}
                    aria-invalid={Boolean(errors.customerType)}
                    aria-describedby={errors.customerType ? 'error-customer-type' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#102D55] focus:outline-none focus:ring-2 ${
                      errors.customerType
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  >
                    <option value="">Select customer type</option>
                    {CUSTOMER_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.customerType && (
                    <p
                      id="error-customer-type"
                      className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.customerType}
                    </p>
                  )}
                </div>

                {/* Required Quantity */}
                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="block text-sm font-semibold text-[#102D55] mb-1.5"
                  >
                    Required Quantity <span className="text-[#8D123B]">*</span>
                  </label>
                  <select
                    id="enquiry-quantity"
                    name="quantity"
                    required
                    value={form.quantity}
                    onChange={(e) => handleFieldChange('quantity', e.target.value)}
                    aria-invalid={Boolean(errors.quantity)}
                    aria-describedby={errors.quantity ? 'error-quantity' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#102D55] focus:outline-none focus:ring-2 ${
                      errors.quantity
                        ? 'border-[#8D123B] focus:ring-[#8D123B]/30'
                        : 'border-[#102D55]/20 focus:border-[#1765B5] focus:ring-[#1765B5]/20'
                    }`}
                  >
                    <option value="">Select quantity range</option>
                    {QUANTITY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.quantity && (
                    <p
                      id="error-quantity"
                      className="mt-1.5 text-xs text-[#8D123B] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.quantity}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-semibold text-[#102D55] mb-1.5"
                >
                  Message <span className="text-xs font-normal text-[#102D55]/60">(Optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Mention preferred series (Silver / Golden Series), questions on box quantity, or delivery location..."
                  className="w-full rounded-xl border border-[#102D55]/20 px-4 py-3 text-sm text-[#102D55] placeholder:text-[#102D55]/40 focus:outline-none focus:border-[#1765B5] focus:ring-2 focus:ring-[#1765B5]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#8D123B] hover:bg-[#750E30] text-white font-semibold text-sm tracking-wide px-6 py-4 shadow-md hover:shadow-lg transition-all"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                CONTINUE TO WHATSAPP ENQUIRY
              </button>

              {/* Honest WhatsApp Launch Status (never fakes submission) */}
              {popupStatus === 'opened' && preparedUrl && (
                <div
                  role="status"
                  className="rounded-2xl bg-[#F3F6FB] border border-[#1765B5]/30 p-4 text-sm text-[#102D55] space-y-2.5"
                >
                  <p className="font-semibold">
                    WhatsApp window opened with your formatted enquiry.
                  </p>
                  <p className="text-xs text-[#102D55]/75">
                    Your enquiry is only sent once you press Send inside WhatsApp. If WhatsApp did
                    not launch on your device, use the direct link or copy the message below:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D55] text-white text-xs font-semibold px-3.5 py-2 hover:bg-[#1765B5]"
                    >
                      Open WhatsApp Link
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#102D55]/20 text-[#102D55] text-xs font-semibold px-3.5 py-2 hover:bg-[#F3F6FB]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Enquiry Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {popupStatus === 'blocked' && preparedUrl && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#8D123B]/[0.06] border border-[#8D123B]/30 p-4 text-sm text-[#102D55] space-y-2.5"
                >
                  <p className="font-semibold text-[#8D123B]">
                    Your browser blocked the automatic WhatsApp window — enquiry not yet sent.
                  </p>
                  <p className="text-xs text-[#102D55]/80">
                    Tap the direct link below to open WhatsApp with your prefilled enquiry, or copy
                    the message and send it to {BUSINESS_INFO.whatsappDisplay}.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8D123B] text-white text-xs font-semibold px-4 py-2.5 hover:bg-[#750E30]"
                    >
                      Open WhatsApp Now
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#102D55]/20 text-[#102D55] text-xs font-semibold px-3.5 py-2 hover:bg-[#F3F6FB]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Enquiry Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

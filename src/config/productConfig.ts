export interface ConfigurableSpec {
  label: string;
  value: string;
  verifiedSource: string;
}

export const BUSINESS_INFO = {
  name: 'Aarti Enterprises',
  productName: 'Disposable Nostril Piercing Tool',
  experienceHeadline: '3+ Years of Product-Selling Experience',
  experienceSummary:
    'Aarti Enterprises has been selling and supplying this product for over three years. We focus on clear product information, direct communication and wholesale enquiries.',
  address: 'Near Walunj Hospital, Opposite Court, Shirur, Pune, Maharashtra, India',
  shortLocation: 'Shirur, Pune, Maharashtra, India',
  whatsappDisplay: '+91 90499 31713',
  whatsappNumber: '919049931713',
  whatsappBaseUrl: 'https://wa.me/919049931713',
  telUrl: 'tel:+919049931713',
  canonicalDomainPlaceholder: 'https://aartienterprises.example.com',
} as const;

/**
 * Configurable product specifications.
 * Keep unconfirmed fields marked "Contact us to confirm" until verified
 * by the business owner or manufacturer documentation.
 */
export const PRODUCT_SPECS: ConfigurableSpec[] = [
  {
    label: 'Product Name',
    value: 'Disposable Nostril Piercing Tool',
    verifiedSource: 'Supplied packaging front panel',
  },
  {
    label: 'Operating Mechanism',
    value: 'Manually operated disposable punch',
    verifiedSource: 'Supplied packaging front panel',
  },
  {
    label: 'Packaging Style',
    value: 'Individually sealed blister-style packaging',
    verifiedSource: 'Supplied product photograph',
  },
  {
    label: 'Series Shown on Box',
    value: 'Silver Series & Golden Series',
    verifiedSource: 'Supplied packaging variant chart',
  },
  {
    label: 'Size Displayed on Chart',
    value: '2mm (shown across variant chart)',
    verifiedSource: 'Supplied packaging variant chart',
  },
  {
    label: 'Box Quantity',
    value: 'Contact us to confirm',
    verifiedSource: 'Requires supplier confirmation',
  },
  {
    label: 'Current Variant Stock',
    value: 'Contact us to confirm',
    verifiedSource: 'Requires supplier confirmation',
  },
  {
    label: 'Wholesale Pricing & MOQ',
    value: 'Available on enquiry',
    verifiedSource: 'Direct quotation via WhatsApp',
  },
  {
    label: 'Documentation / Classification',
    value: 'Contact us to confirm',
    verifiedSource: 'Requires supplier confirmation',
  },
];

export const CUSTOMER_TYPES = [
  'Jewellery Retailer',
  'Beauty Business',
  'Professional Piercing Studio',
  'Wholesale Buyer',
  'Distributor',
  'Other Business',
] as const;

export const QUANTITY_OPTIONS = [
  '1–5 units',
  '6–24 units',
  '25–49 units',
  '50+ units',
  'Need product information first',
] as const;

export type CustomerType = (typeof CUSTOMER_TYPES)[number];
export type QuantityOption = (typeof QUANTITY_OPTIONS)[number];

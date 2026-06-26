/* ---------- Pricing types ---------- */

export type CurrencyCode = 'USD' | 'EUR' | 'INR';

export type BillingCycle = 'monthly' | 'annual';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  /** Position of symbol relative to the formatted amount */
  position: 'before' | 'after';
  /** Locale string for number formatting */
  locale: string;
  /** Multiplier applied to base USD price */
  multiplier: number;
}

/* ---------- Currency configurations ---------- */

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', position: 'before', locale: 'en-US', multiplier: 1 },
  EUR: { code: 'EUR', symbol: '€', position: 'before', locale: 'de-DE', multiplier: 0.92 },
  INR: { code: 'INR', symbol: '₹', position: 'before', locale: 'en-IN', multiplier: 83.12 },
} as const;

export const ANNUAL_DISCOUNT = 0.8; // 20 % off

/* ---------- Plan definitions ---------- */

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  /** Base price in USD (monthly) */
  basePrice: number;
  features: PlanFeature[];
  highlighted: boolean;
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small teams exploring data automation.',
    basePrice: 29,
    features: [
      { text: 'Up to 5 AI agents', included: true },
      { text: '10,000 tasks / month', included: true },
      { text: 'Basic analytics dashboard', included: true },
      { text: 'Email support', included: true },
      { text: 'API access', included: false },
      { text: 'Custom integrations', included: false },
    ],
    highlighted: false,
    ctaLabel: 'Start Free Trial',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'For growing teams that need advanced automation.',
    basePrice: 79,
    features: [
      { text: 'Up to 25 AI agents', included: true },
      { text: '100,000 tasks / month', included: true },
      { text: 'Advanced analytics & reports', included: true },
      { text: 'Priority support', included: true },
      { text: 'Full API access', included: true },
      { text: 'Custom integrations', included: false },
    ],
    highlighted: true,
    ctaLabel: 'Get Started',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Unlimited power for organizations at scale.',
    basePrice: 199,
    features: [
      { text: 'Unlimited AI agents', included: true },
      { text: 'Unlimited tasks', included: true },
      { text: 'Custom analytics & BI', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Full API access', included: true },
      { text: 'Custom integrations', included: true },
    ],
    highlighted: false,
    ctaLabel: 'Contact Sales',
  },
];
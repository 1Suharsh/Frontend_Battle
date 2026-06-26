import {
  CURRENCIES,
  ANNUAL_DISCOUNT,
  type CurrencyCode,
  type BillingCycle,
} from '@/constants/pricing';

/**
 * Compute the final displayed price for a given base price, currency, and billing cycle.
 *
 * Formula:  basePrice × currencyMultiplier × billingMultiplier
 *
 * The billing multiplier is 1 for monthly and ANNUAL_DISCOUNT (0.8) for annual.
 */
export function computePrice(
  basePrice: number,
  currency: CurrencyCode,
  billing: BillingCycle,
): number {
  const { multiplier } = CURRENCIES[currency];
  const billingMultiplier = billing === 'annual' ? ANNUAL_DISCOUNT : 1;
  return basePrice * multiplier * billingMultiplier;
}

/**
 * Format a numeric price into a locale-aware string with the correct currency symbol.
 *
 * Example:  formatPrice(72.8, 'USD') → "$72.80"
 */
export function formatPrice(
  amount: number,
  currency: CurrencyCode,
): string {
  const config = CURRENCIES[currency];
  const formatted = amount.toLocaleString(config.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return config.position === 'before'
    ? `${config.symbol}${formatted}`
    : `${formatted}${config.symbol}`;
}
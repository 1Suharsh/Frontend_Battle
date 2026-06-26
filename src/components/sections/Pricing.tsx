'use client';

import React, { useState, useCallback, useMemo, memo, type FC } from 'react';
import {
  PRICING_PLANS,
  CURRENCIES,
  type CurrencyCode,
  type BillingCycle,
} from '@/constants/pricing';
import { computePrice, formatPrice } from '@/utils/pricing-engine';

/* ---------- Currency Selector ---------- */

interface CurrencySelectorProps {
  value: CurrencyCode;
  onChange: (c: CurrencyCode) => void;
}

const CurrencySelector: FC<CurrencySelectorProps> = memo(({ value, onChange }) => (
  <div className="relative" role="listbox" aria-label="Select currency">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as CurrencyCode)}
      className="appearance-none rounded-lg border border-border-subtle bg-surface px-3 py-2 pr-8 text-sm text-arctic-powder transition-colors hover:border-border-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forsythia"
      aria-label="Currency"
    >
      {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
        <option key={code} value={code}>
          {code} ({CURRENCIES[code].symbol})
        </option>
      ))}
    </select>
    <svg
      className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 h-4 w-4 text-text-muted"
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="m19.5 8.25l-7.5 7.5l-7.5-7.5" />
    </svg>
  </div>
));
CurrencySelector.displayName = 'CurrencySelector';

/* ---------- Billing Toggle ---------- */

interface BillingToggleProps {
  value: BillingCycle;
  onChange: (b: BillingCycle) => void;
}

const BillingToggle: FC<BillingToggleProps> = memo(({ value, onChange }) => (
  <div className="flex items-center gap-3" role="radiogroup" aria-label="Billing cycle">
    <span className={`text-sm ${value === 'monthly' ? 'text-arctic-powder' : 'text-text-muted'}`}>
      Monthly
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={value === 'annual'}
      onClick={() => onChange(value === 'monthly' ? 'annual' : 'monthly')}
      aria-label={`Switch to ${value === 'monthly' ? 'annual' : 'monthly'} billing`}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forsythia ${
        value === 'annual' ? 'bg-forsythia' : 'bg-nocturnal-expedition'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-oceanic-noir shadow transition-transform duration-200 ${
          value === 'annual' ? 'translate-x-6' : 'translate-x-1'
        }`}
        aria-hidden="true"
      />
    </button>
    <span className={`text-sm ${value === 'annual' ? 'text-arctic-powder' : 'text-text-muted'}`}>
      Annual
    </span>
    {value === 'annual' && (
      <span className="rounded-full bg-forsythia/15 px-2 py-0.5 text-xs font-medium text-forsythia">
        Save 20%
      </span>
    )}
  </div>
));
BillingToggle.displayName = 'BillingToggle';

/* ---------- Price Display (isolated memoized component) ---------- */

interface PriceDisplayProps {
  basePrice: number;
  currency: CurrencyCode;
  billing: BillingCycle;
}

const PriceDisplay: FC<PriceDisplayProps> = memo(({ basePrice, currency, billing }) => {
  const price = useMemo(() => computePrice(basePrice, currency, billing), [basePrice, currency, billing]);
  const formatted = useMemo(() => formatPrice(price, currency), [price, currency]);
  const period = billing === 'annual' ? '/mo (billed annually)' : '/mo';

  return (
    <div className="mt-6 mb-6">
      <span className="text-4xl font-bold text-arctic-powder md:text-5xl">{formatted}</span>
      <span className="ml-1 text-sm text-text-muted">{period}</span>
    </div>
  );
});
PriceDisplay.displayName = 'PriceDisplay';

/* ---------- Plan Card ---------- */

interface PlanCardProps {
  plan: typeof PRICING_PLANS[number];
  currency: CurrencyCode;
  billing: BillingCycle;
}

const PlanCard: FC<PlanCardProps> = memo(({ plan, currency, billing }) => (
  <article
    className={`flex flex-col rounded-2xl p-6 md:p-8 ${
      plan.highlighted
        ? 'pricing-highlighted relative'
        : 'border border-border-subtle bg-surface'
    }`}
  >
    {plan.highlighted && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-forsythia px-3 py-0.5 text-xs font-semibold text-oceanic-noir">
        Most Popular
      </div>
    )}

    <div>
      <h3 className="text-lg font-semibold text-arctic-powder">{plan.name}</h3>
      <p className="mt-1 text-sm text-text-muted">{plan.description}</p>
    </div>

    {/* Isolated price display — only this re-renders on currency/billing change */}
    <PriceDisplay basePrice={plan.basePrice} currency={currency} billing={billing} />

    {/* Features list */}
    <ul className="mb-8 flex-1 space-y-3" role="list">
      {plan.features.map((f) => (
        <li key={f.text} className="flex items-start gap-2.5 text-sm">
          {f.included ? (
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-forsythia" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-text-muted/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          <span className={f.included ? 'text-arctic-powder' : 'text-text-muted/50'}>{f.text}</span>
        </li>
      ))}
    </ul>

    <a
      href="#cta"
      className={
        plan.highlighted
          ? 'btn-gradient block rounded-lg py-3 text-center text-sm'
          : 'btn-ghost block rounded-lg py-3 text-center text-sm'
      }
    >
      {plan.ctaLabel}
    </a>
  </article>
));
PlanCard.displayName = 'PlanCard';

/* ---------- Pricing Section ---------- */

export const Pricing: React.FC = memo(() => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  const handleCurrencyChange = useCallback((c: CurrencyCode) => setCurrency(c), []);
  const handleBillingChange = useCallback((b: BillingCycle) => setBilling(b), []);

  return (
    <section id="pricing" className="relative py-24 md:py-32" aria-label="Pricing">
      {/* Background accent */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
        aria-hidden="true"
      >
        <div
          className="h-[400px] w-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,200,1,0.04) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">Pricing</p>
          <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
            Simple, transparent{' '}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="mt-4 text-base text-text-muted md:text-lg">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Controls */}
        <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <CurrencySelector value={currency} onChange={handleCurrencyChange} />
          <BillingToggle value={billing} onChange={handleBillingChange} />
        </div>

        {/* Plan grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} currency={currency} billing={billing} />
          ))}
        </div>
      </div>
    </section>
  );
});
Pricing.displayName = 'Pricing';

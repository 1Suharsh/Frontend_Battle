'use client';

import React, { memo } from 'react';
import { TRUSTED_COMPANIES } from '@/constants/navigation';

/* ---------- Trusted Companies ---------- */

export const TrustedCompanies: React.FC = memo(() => {
  const doubled = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];

  return (
    <section className="relative overflow-hidden border-y border-border-subtle py-12" aria-label="Trusted by leading companies">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-widest text-text-muted">
          Trusted by innovative teams worldwide
        </p>
      </div>

      {/* Ticker */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-oceanic-noir to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-oceanic-noir to-transparent" aria-hidden="true" />

        <div className="logo-ticker" aria-hidden="true">
          {doubled.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="mx-10 flex items-center text-lg font-semibold text-text-muted/50 whitespace-nowrap select-none"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
TrustedCompanies.displayName = 'TrustedCompanies';
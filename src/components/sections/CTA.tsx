'use client';

import React, { memo } from 'react';

/* ---------- CTA Section ---------- */

export const CTA: React.FC = memo(() => (
  <section id="cta" className="relative py-24 md:py-32" aria-label="Get started">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div
        className="relative overflow-hidden rounded-3xl px-8 py-16 text-center md:px-16 md:py-24"
        style={{
          background: 'linear-gradient(135deg, #114C5A 0%, #172B36 50%, #114C5A 100%)',
          border: '1px solid rgba(255,200,1,0.15)',
        }}
      >
        {/* Decorative glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <div
            className="h-[300px] w-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,200,1,0.08) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
            Ready to <span className="gradient-text">transform</span> your data?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-text-muted md:text-lg">
            Join 2,000+ teams already using DataPulse. Start your free 14-day trial —
            no credit card required.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#pricing"
              className="btn-gradient rounded-lg px-8 py-3.5 text-base"
            >
              Start Free Trial
            </a>
            <a
              href="#features"
              className="btn-ghost rounded-lg px-8 py-3.5 text-base"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
));
CTA.displayName = 'CTA';

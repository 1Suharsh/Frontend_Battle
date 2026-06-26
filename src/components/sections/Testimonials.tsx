'use client';

import React, { memo } from 'react';
import { TESTIMONIALS } from '@/constants/testimonials';

/* ---------- Testimonial Card ---------- */

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = memo(
  ({ name, role, company, quote, initials, index }) => (
    <article
      className="testimonial-card p-6"
      style={{ animation: `fade-in-up 400ms ease-out ${index * 80}ms both` }}
    >
      {/* Quote */}
      <blockquote className="mb-6 text-sm leading-relaxed text-arctic-powder/90">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-nocturnal-expedition text-xs font-semibold text-forsythia"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div>
          <p className="text-sm font-medium text-arctic-powder">{name}</p>
          <p className="text-xs text-text-muted">
            {role}, {company}
          </p>
        </div>
      </div>
    </article>
  ),
);
TestimonialCard.displayName = 'TestimonialCard';

/* ---------- Testimonials Section ---------- */

export const Testimonials: React.FC = memo(() => (
  <section className="relative py-24 md:py-32" aria-label="Testimonials">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      {/* Section header */}
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">
          Testimonials
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
          Loved by <span className="gradient-text">data teams</span>
        </h2>
        <p className="mt-4 text-base text-text-muted md:text-lg">
          See why hundreds of teams trust DataPulse to power their data operations.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.id} {...t} index={i} />
        ))}
      </div>
    </div>
  </section>
));
Testimonials.displayName = 'Testimonials';

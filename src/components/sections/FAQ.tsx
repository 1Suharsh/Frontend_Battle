'use client';

import React, { memo, useState, useCallback } from 'react';
import { FAQ_DATA } from '@/constants/faq';

/* ---------- FAQ Item ---------- */

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  id: string;
}

const FAQItem: React.FC<FAQItemProps> = memo(
  ({ question, answer, isOpen, onToggle, index, id }) => (
    <div
      className="border-b border-border-subtle"
      style={{ animation: `fade-in-up 300ms ease-out ${index * 50}ms both` }}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          id={`faq-btn-${id}`}
          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-forsythia focus-visible:outline-2 focus-visible:outline-forsythia"
        >
          <span className="text-base font-medium text-arctic-powder md:text-lg">{question}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`h-5 w-5 shrink-0 text-text-muted transition-transform duration-300 ease-in-out ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="m19.5 8.25l-7.5 7.5l-7.5-7.5"
            />
          </svg>
        </button>
      </h3>
      <div
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className="accordion-content"
        data-open={isOpen}
      >
        <div>
          <p className="pb-5 text-sm leading-relaxed text-text-muted">{answer}</p>
        </div>
      </div>
    </div>
  ),
);
FAQItem.displayName = 'FAQItem';

/* ---------- FAQ Section ---------- */

export const FAQ: React.FC = memo(() => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = useCallback((idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  }, []);

  return (
    <section className="relative py-24 md:py-32" aria-label="Frequently Asked Questions">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
            Frequently asked{' '}
            <span className="gradient-text">questions</span>
          </h2>
        </div>

        {/* Accordion */}
        <div role="list">
          {FAQ_DATA.map((item, idx) => (
            <FAQItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
              index={idx}
              id={item.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
FAQ.displayName = 'FAQ';

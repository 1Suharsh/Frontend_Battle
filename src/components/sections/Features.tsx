'use client';

import React, { memo, useState, useCallback, useEffect, useRef } from 'react';
import { FEATURES, type Feature } from '@/constants/features';
import { useMediaQuery } from '@/hooks/use-media-query';

/* ---------- Chevron SVG (from asset pack) ---------- */

const ChevronIcon: React.FC<{ className?: string; open: boolean }> = memo(({ className, open }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} transition-transform duration-300 ease-in-out ${open ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="m19.5 8.25l-7.5 7.5l-7.5-7.5" />
  </svg>
));
ChevronIcon.displayName = 'ChevronIcon';

/* ---------- Bento Grid Card (desktop) ---------- */

interface BentoCardProps {
  feature: Feature;
  isActive: boolean;
  onClick: () => void;
  index: number;
}

const BentoCard: React.FC<BentoCardProps> = memo(({ feature, isActive, onClick, index }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isActive}
    className={`group gradient-border hover-glow flex flex-col justify-between overflow-hidden rounded-xl p-6 text-left transition-all duration-300 md:p-8 ${
      isActive ? 'feature-card-active' : ''
    }`}
    style={{
      gridColumn: `span ${feature.colSpan}`,
      gridRow: `span ${feature.rowSpan}`,
      animation: `fade-in-up 400ms ease-out ${index * 60}ms both`,
    }}
  >
    <div>
      <div className="icon-float mb-4 inline-flex rounded-lg bg-nocturnal-expedition/40 p-3 text-forsythia">
        <feature.Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-arctic-powder md:text-xl">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-text-muted">{feature.description}</p>
    </div>
    {isActive && (
      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-forsythia">
        <span>Explore</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8.25 4.5l7.5 7.5l-7.5 7.5" />
        </svg>
      </div>
    )}
  </button>
));
BentoCard.displayName = 'BentoCard';

/* ---------- Accordion Item (mobile) ---------- */

interface AccordionItemProps {
  feature: Feature;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const AccordionItem: React.FC<AccordionItemProps> = memo(({ feature, isOpen, onToggle, index }) => (
  <div
    className="border-b border-border-subtle"
    style={{ animation: `fade-in-up 300ms ease-out ${index * 40}ms both` }}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      id={`accordion-btn-${feature.id}`}
      aria-controls={`accordion-panel-${feature.id}`}
      className="flex w-full items-center justify-between gap-4 py-5 text-left"
    >
      <div className="flex items-center gap-3">
        <feature.Icon className="h-5 w-5 shrink-0 text-forsythia" />
        <span className="text-base font-medium text-arctic-powder">{feature.title}</span>
      </div>
      <ChevronIcon className="h-5 w-5 shrink-0 text-text-muted" open={isOpen} />
    </button>
    <div
      id={`accordion-panel-${feature.id}`}
      role="region"
      aria-labelledby={`accordion-btn-${feature.id}`}
      className="accordion-content"
      data-open={isOpen}
    >
      <div>
        <p className="pb-5 pl-8 text-sm leading-relaxed text-text-muted">
          {feature.description}
        </p>
      </div>
    </div>
  </div>
));
AccordionItem.displayName = 'AccordionItem';

/* ---------- Features Section ---------- */

export const Features: React.FC = memo(() => {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [activeIndex, setActiveIndex] = useState(0);

  /* Sync accordion open state with activeIndex on mobile */
  const handleBentoClick = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const handleAccordionToggle = useCallback((idx: number) => {
    setActiveIndex(prev => (prev === idx ? -1 : idx));
  }, []);

  /* When resizing, preserve active index */
  const prevDesktop = useRef(isDesktop);
  useEffect(() => {
    if (prevDesktop.current !== isDesktop) {
      prevDesktop.current = isDesktop;
      // activeIndex is preserved automatically
    }
  }, [isDesktop]);

  return (
    <section id="features" className="relative py-24 md:py-32" aria-label="Features">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">Features</p>
          <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
            Everything you need to{' '}
            <span className="gradient-text">automate at scale</span>
          </h2>
          <p className="mt-4 text-base text-text-muted md:text-lg">
            A comprehensive toolkit designed for modern data teams. From AI-powered agents
            to enterprise-grade security.
          </p>
        </div>

        {/* Desktop: Bento Grid */}
        {isDesktop && (
          <div
            className="grid auto-rows-min grid-cols-3 gap-4"
            role="radiogroup"
            aria-label="Feature selection"
          >
            {FEATURES.map((feature, idx) => (
              <BentoCard
                key={feature.id}
                feature={feature}
                isActive={activeIndex === idx}
                onClick={() => handleBentoClick(idx)}
                index={idx}
              />
            ))}
          </div>
        )}

        {/* Mobile: Accordion */}
        {!isDesktop && (
          <div className="mx-auto max-w-xl rounded-xl border border-border-subtle bg-surface px-5">
            {FEATURES.map((feature, idx) => (
              <AccordionItem
                key={feature.id}
                feature={feature}
                isOpen={activeIndex === idx}
                onToggle={() => handleAccordionToggle(idx)}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
Features.displayName = 'Features';
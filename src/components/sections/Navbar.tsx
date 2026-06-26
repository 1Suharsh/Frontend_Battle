'use client';

import React, { useState, useCallback, memo } from 'react';
import { NAV_LINKS } from '@/constants/navigation';
import { useScrollPosition } from '@/hooks/use-scroll-position';

/* ---------- Chevron (from SVG pack, inline for performance) ---------- */

const ChevronDown: React.FC<{ className?: string }> = memo(({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    className={className} aria-hidden="true">
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="m19.5 8.25l-7.5 7.5l-7.5-7.5" />
  </svg>
));
ChevronDown.displayName = 'ChevronDown';

/* ---------- Mobile menu button ---------- */

const MenuButton: React.FC<{
  isOpen: boolean;
  onClick: () => void;
  label: string;
}> = memo(({ isOpen, onClick, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={isOpen}
    aria-label={label}
    className="inline-flex items-center justify-center rounded-lg p-2 text-arctic-powder/70 transition-colors hover:text-arctic-powder focus-visible:outline-2 focus-visible:outline-forsythia md:hidden"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      {isOpen ? (
        <path d="M6 18L18 6M6 6l12 12" />
      ) : (
        <>
          <line x1="3" y1="7" x2="21" y2="7" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="17" x2="21" y2="17" />
        </>
      )}
    </svg>
  </button>
));
MenuButton.displayName = 'MenuButton';

/* ---------- Navbar ---------- */

export const Navbar: React.FC = memo(() => {
  const scrollY = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isScrolled = scrollY > 20;
  const toggleMobile = useCallback(() => setMobileOpen(p => !p), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'navbar-blur bg-oceanic-noir/80 border-b border-border-subtle'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-arctic-powder" aria-label="DataPulse Home">
          <svg width="28" height="28" viewBox="0 0 16 16" fill="#FFC801" aria-hidden="true">
            <path d="M8.372 1.349a.75.75 0 0 0-.744 0l-4.81 2.748L8 7.131l5.182-3.034zM14 5.357L8.75 8.43v6.005l4.872-2.784A.75.75 0 0 0 14 11zm-6.75 9.078V8.43L2 5.357V11c0 .27.144.518.378.651z" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">DataPulse</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-text-muted transition-colors duration-200 ease-out hover:text-arctic-powder"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#pricing"
          className="btn-gradient hidden rounded-lg px-5 py-2.5 text-sm md:inline-flex"
        >
          Get Started
        </a>

        {/* Mobile menu button */}
        <MenuButton
          isOpen={mobileOpen}
          onClick={toggleMobile}
          label={mobileOpen ? 'Close menu' : 'Open menu'}
        />
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          mobileOpen ? 'max-h-80 border-b border-border-subtle' : 'max-h-0'
        }`}
        role="region"
        aria-label="Mobile navigation"
      >
        <ul className="flex flex-col gap-1 px-6 pb-4" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMobile}
                className="block rounded-lg px-3 py-2.5 text-sm text-text-muted transition-colors hover:bg-surface hover:text-arctic-powder"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#pricing"
              onClick={closeMobile}
              className="btn-gradient block rounded-lg px-3 py-2.5 text-center text-sm"
            >
              Get Started
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
});
Navbar.displayName = 'Navbar';
'use client';

import React, { memo } from 'react';
import { NAV_LINKS } from '@/constants/navigation';

const FOOTER_SECTIONS = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'API Docs'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Tutorials', 'Community', 'Status', 'Support'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'GDPR', 'DPA'],
  },
] as const;

/* ---------- Footer ---------- */

export const Footer: React.FC = memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-oceanic-noir/50" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 text-arctic-powder" aria-label="DataPulse Home">
              <svg width="24" height="24" viewBox="0 0 16 16" fill="#FFC801" aria-hidden="true">
                <path d="M8.372 1.349a.75.75 0 0 0-.744 0l-4.81 2.748L8 7.131l5.182-3.034zM14 5.357L8.75 8.43v6.005l4.872-2.784A.75.75 0 0 0 14 11zm-6.75 9.078V8.43L2 5.357V11c0 .27.144.518.378.651z" />
              </svg>
              <span className="text-base font-semibold tracking-tight">DataPulse</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              AI-powered data automation platform that helps teams build, deploy, and scale intelligent workflows.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold text-arctic-powder">{section.title}</h3>
              <ul className="space-y-2.5" role="list">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-muted transition-colors duration-200 ease-out hover:text-arctic-powder"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="section-divider mt-12 mb-8" aria-hidden="true" />
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {currentYear} DataPulse. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-text-muted transition-colors hover:text-arctic-powder"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
});
Footer.displayName = 'Footer';

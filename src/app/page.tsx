'use client';

import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustedCompanies } from '@/components/sections/TrustedCompanies';
import { DashboardPreview } from '@/components/sections/DashboardPreview';
import { Features } from '@/components/sections/Features';
import { WorkflowAutomation } from '@/components/sections/WorkflowAutomation';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';
import { Footer } from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <section className="section-divider" aria-hidden="true" />
        <DashboardPreview />
        <section className="section-divider" aria-hidden="true" />
        <Features />
        <section className="section-divider" aria-hidden="true" />
        <WorkflowAutomation />
        <section className="section-divider" aria-hidden="true" />
        <Pricing />
        <section className="section-divider" aria-hidden="true" />
        <Testimonials />
        <section className="section-divider" aria-hidden="true" />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
'use client';

import React, { memo, useCallback, useEffect, useRef } from 'react';

/* ---------- Hero ---------- */

export const Hero: React.FC = memo(() => {
  const containerRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const layers = containerRef.current.querySelectorAll<HTMLElement>('.parallax-layer');
    layers.forEach((layer) => {
      const speed = parseFloat(layer.dataset.speed ?? '1');
      const tx = x * speed * 20;
      const ty = y * speed * 20;
      layer.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      ref={containerRef}
      className="parallax-container relative min-h-screen overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32"
      aria-label="Hero"
    >
      {/* Grid overlay */}
      <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Background blobs */}
      <div
        className="blob parallax-layer left-[10%] top-[10%] h-[500px] w-[500px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,200,1,0.12) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
        }}
        data-speed="0.8"
        aria-hidden="true"
      />
      <div
        className="blob parallax-layer right-[5%] top-[30%] h-[600px] w-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(17,76,90,0.35) 0%, transparent 70%)',
          animation: 'float-slow 10s ease-in-out infinite',
        }}
        data-speed="0.5"
        aria-hidden="true"
      />
      <div
        className="blob parallax-layer bottom-[10%] left-[30%] h-[400px] w-[400px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,153,50,0.08) 0%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite 2s',
        }}
        data-speed="0.6"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/50 px-4 py-1.5 text-xs text-mystic-mint"
            style={{ animation: 'fade-in-up 500ms ease-out' }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-forsythia" aria-hidden="true" />
            Now with GPT-5 level intelligence
          </div>

          {/* Headline */}
          <h1
            className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl"
            style={{ animation: 'fade-in-up 500ms ease-out 100ms both' }}
          >
            Automate Your Data{' '}
            <span className="gradient-text">With Intelligence</span>
          </h1>

          {/* Paragraph */}
          <p
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl"
            style={{ animation: 'fade-in-up 500ms ease-out 200ms both' }}
          >
            Deploy AI agents that transform raw data into actionable insights.
            Build, monitor, and scale automations — all from one unified platform.
          </p>

          {/* CTA buttons */}
          <div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animation: 'fade-in-up 500ms ease-out 300ms both' }}
          >
            <a href="#pricing" className="btn-gradient rounded-lg px-8 py-3.5 text-base">
              Start Free Trial
            </a>
            <a href="#features" className="btn-ghost rounded-lg px-8 py-3.5 text-base">
              Explore Features
            </a>
          </div>
        </div>

        {/* Dashboard mockup */}
        <div
          className="mx-auto mt-16 max-w-5xl md:mt-20"
          style={{ animation: 'fade-in-up 600ms ease-out 400ms both' }}
        >
          <div className="dashboard-glow overflow-hidden rounded-xl border border-border-subtle bg-surface">
            {/* Mock title bar */}
            <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/60" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/60" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-green-400/60" aria-hidden="true" />
              <span className="ml-4 text-xs text-text-muted">dashboard.datapulse.ai</span>
            </div>
            {/* Mock dashboard content */}
            <div className="grid grid-cols-4 gap-4 p-6 md:grid-cols-12">
              {/* Sidebar mock */}
              <div className="col-span-4 hidden space-y-3 md:col-span-3 md:block">
                {['Overview', 'Agents', 'Workflows', 'Analytics', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={`rounded-lg px-3 py-2 text-xs ${
                      i === 0 ? 'bg-nocturnal-expedition/50 text-forsythia' : 'text-text-muted'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Main area */}
              <div className="col-span-4 space-y-4 md:col-span-9">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Tasks Completed', value: '12,847', change: '+23%' },
                    { label: 'Active Agents', value: '24', change: '+4' },
                    { label: 'Uptime', value: '99.97%', change: '↑' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-border-subtle bg-oceanic-noir/50 p-3"
                    >
                      <p className="text-[10px] text-text-muted">{stat.label}</p>
                      <p className="mt-1 text-sm font-semibold text-arctic-powder">{stat.value}</p>
                      <p className="text-[10px] text-forsythia">{stat.change}</p>
                    </div>
                  ))}
                </div>
                {/* Chart area mock */}
                <div className="h-32 rounded-lg border border-border-subtle bg-oceanic-noir/50 p-4">
                  <div className="flex h-full items-end gap-1.5">
                    {[40, 65, 45, 80, 55, 70, 90, 60, 85, 50, 75, 95].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${h}%`,
                          background: `linear-gradient(to top, #114C5A, ${i === 11 ? '#FFC801' : '#1a3240'})`,
                          transition: 'height 400ms ease-in-out',
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                {/* Recent tasks */}
                <div className="space-y-2">
                  {['Data sync completed', 'Report generated', 'Anomaly detected', 'Pipeline optimized'].map(
                    (task, i) => (
                      <div
                        key={task}
                        className="flex items-center justify-between rounded-lg border border-border-subtle bg-oceanic-noir/50 px-3 py-2 text-xs"
                      >
                        <span className="text-arctic-powder">{task}</span>
                        <span className="text-text-muted">{['2m', '5m', '12m', '18m'][i]} ago</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
Hero.displayName = 'Hero';
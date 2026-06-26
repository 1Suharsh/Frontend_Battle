'use client';

import React, { memo } from 'react';

/* ---------- AI Dashboard Preview ---------- */

export const DashboardPreview: React.FC = memo(() => (
  <section className="relative py-24 md:py-32" aria-label="AI Dashboard Preview">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Text content */}
        <div style={{ animation: 'fade-in-up 500ms ease-out both' }}>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">
            Dashboard
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-4xl lg:text-5xl">
            Your command center for{' '}
            <span className="gradient-text">intelligent data</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted md:text-lg">
            Monitor every workflow, track agent performance, and get predictive insights
            — all from a single, real-time dashboard designed for clarity.
          </p>

          <ul className="mt-8 space-y-4" role="list">
            {[
              'Real-time pipeline monitoring with anomaly detection',
              'AI-powered performance recommendations',
              'Custom widgets and drag-and-drop layouts',
              'Exportable reports in PDF, CSV, and API formats',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-arctic-powder/90">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-forsythia"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard visual */}
        <div style={{ animation: 'fade-in-up 500ms ease-out 200ms both' }}>
          <div className="dashboard-glow overflow-hidden rounded-2xl border border-border-subtle bg-surface">
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" aria-hidden="true" />
              </div>
              <span className="text-[10px] text-text-muted">analytics.datapulse.ai</span>
              <div className="w-16" />
            </div>

            <div className="p-5">
              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { label: 'Pipeline Health', value: '98.2%', color: '#FFC801' },
                  { label: 'Data Processed', value: '2.4 TB', color: '#FF9932' },
                  { label: 'Active Workflows', value: '156', color: '#D9E8E2' },
                  { label: 'Cost Saved', value: '$48K', color: '#FFC801' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border-subtle bg-oceanic-noir/50 p-3"
                  >
                    <p className="text-[10px] text-text-muted">{m.label}</p>
                    <p className="mt-1 text-lg font-bold" style={{ color: m.color }}>{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Activity chart mock */}
              <div className="mt-4 rounded-lg border border-border-subtle bg-oceanic-noir/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-medium text-arctic-powder">Processing Activity</p>
                  <span className="text-[10px] text-forsythia">Live</span>
                </div>
                <div className="flex h-24 items-end gap-1">
                  {[
                    30, 55, 40, 70, 50, 85, 60, 90, 45, 75, 65, 95, 50, 80, 70, 88, 42, 68, 78, 92,
                    55, 72, 63, 97,
                  ].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm transition-all duration-300"
                      style={{
                        height: `${h}%`,
                        background:
                          h > 85
                            ? 'linear-gradient(to top, #FFC801, #FF9932)'
                            : 'linear-gradient(to top, #114C5A, #1a3240)',
                      }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              {/* Agent status */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { name: 'Data Sync Agent', status: 'Running', statusColor: '#22c55e' },
                  { name: 'Report Generator', status: 'Running', statusColor: '#22c55e' },
                  { name: 'Anomaly Detector', status: 'Idle', statusColor: '#8faab3' },
                  { name: 'Pipeline Optimizer', status: 'Running', statusColor: '#22c55e' },
                ].map((agent) => (
                  <div
                    key={agent.name}
                    className="flex items-center justify-between rounded-lg border border-border-subtle bg-oceanic-noir/50 px-3 py-2"
                  >
                    <span className="text-[11px] text-arctic-powder truncate max-w-[70%]">{agent.name}</span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: agent.statusColor }}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] text-text-muted">{agent.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
));
DashboardPreview.displayName = 'DashboardPreview';
'use client';

import React, { memo } from 'react';

/* ---------- Workflow step data ---------- */

const STEPS = [
  {
    step: '01',
    title: 'Connect',
    description: 'Link your data sources — databases, APIs, SaaS apps, and file systems. 200+ connectors ready out of the box.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
        className="h-6 w-6" aria-hidden="true">
        <path fillRule="evenodd"
          d="M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037a.75.75 0 0 1-.646 1.353a5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Z"
          clipRule="evenodd" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Build',
    description: 'Design workflows visually or let AI agents build them for you. Define triggers, conditions, and actions in a drag-and-drop canvas.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        className="h-6 w-6" aria-hidden="true">
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}>
          <path d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z" />
          <path d="M15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z" />
        </g>
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Deploy',
    description: 'Push to production with one click. AI agents monitor execution, handle failures, and self-heal in real time.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"
        className="h-6 w-6" aria-hidden="true">
        <path d="M8.372 1.349a.75.75 0 0 0-.744 0l-4.81 2.748L8 7.131l5.182-3.034zM14 5.357L8.75 8.43v6.005l4.872-2.784A.75.75 0 0 0 14 11zm-6.75 9.078V8.43L2 5.357V11c0 .27.144.518.378.651z" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Optimize',
    description: 'Continuous learning agents analyze performance patterns and automatically refine your workflows for maximum efficiency.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        className="h-6 w-6" aria-hidden="true">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
] as const;

/* ---------- Workflow Automation ---------- */

export const WorkflowAutomation: React.FC = memo(() => (
  <section id="workflow" className="relative py-24 md:py-32" aria-label="Workflow Automation">
    {/* Subtle background accent */}
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <div
        className="h-[600px] w-[600px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(17,76,90,0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
    </div>

    <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
      {/* Section header */}
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-forsythia">Workflow</p>
        <h2 className="text-3xl font-bold tracking-tight text-arctic-powder md:text-5xl">
          From idea to automation{' '}
          <span className="gradient-text">in minutes</span>
        </h2>
        <p className="mt-4 text-base text-text-muted md:text-lg">
          A streamlined four-step process that turns complex data operations
          into reliable, self-optimizing workflows.
        </p>
      </div>

      {/* Steps */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <article
            key={step.step}
            className="gradient-border hover-glow group relative rounded-xl p-6"
            style={{ animation: `fade-in-up 400ms ease-out ${i * 100}ms both` }}
          >
            {/* Step number */}
            <span className="absolute top-4 right-4 text-4xl font-bold text-oceanic-noir/60 select-none" aria-hidden="true">
              {step.step}
            </span>

            <div className="icon-float mb-4 inline-flex rounded-lg bg-nocturnal-expedition/40 p-3 text-forsythia">
              {step.icon}
            </div>

            <h3 className="mb-2 text-lg font-semibold text-arctic-powder">{step.title}</h3>
            <p className="text-sm leading-relaxed text-text-muted">{step.description}</p>

            {/* Connector arrow (desktop only) */}
            {i < STEPS.length - 1 && (
              <div className="step-connector hidden lg:block" aria-hidden="true" />
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
));
WorkflowAutomation.displayName = 'WorkflowAutomation';
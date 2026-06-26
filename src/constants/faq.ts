export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do AI agents learn my data pipelines?',
    answer:
      'Our agents use a combination of pattern recognition and reinforcement learning. When you connect your first data source, the agent observes the structure, volume, and transformation patterns. Within hours — not weeks — it begins suggesting automations tailored to your specific workflows.',
  },
  {
    id: 'faq-2',
    question: 'Is my data secure?',
    answer:
      'Absolutely. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 Type II certified, GDPR compliant, and offer on-premise deployment for Enterprise plans. Your data never leaves your designated region.',
  },
  {
    id: 'faq-3',
    question: 'Can I cancel or change my plan at any time?',
    answer:
      'Yes. There are no long-term contracts. You can upgrade, downgrade, or cancel your subscription at any time from your account settings. Changes take effect at the start of your next billing cycle.',
  },
  {
    id: 'faq-4',
    question: 'What integrations are available?',
    answer:
      'We support 200+ out-of-the-box integrations including Snowflake, BigQuery, PostgreSQL, Salesforce, HubSpot, Slack, Jira, and more. For custom needs, our REST API and SDKs (Python, Node.js, Go) provide full programmatic access.',
  },
  {
    id: 'faq-5',
    question: 'How does the 14-day free trial work?',
    answer:
      'Sign up with just your email — no credit card required. You get full access to the Professional plan features for 14 days. At the end of the trial, you can choose any plan or your account will revert to a limited free tier.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer custom enterprise solutions?',
    answer:
      'Yes. Our Enterprise plan includes custom model training, dedicated infrastructure, SLA guarantees (99.99% uptime), and a dedicated account manager. Contact our sales team for a tailored proposal.',
  },
];
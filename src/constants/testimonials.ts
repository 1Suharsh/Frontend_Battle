export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarInitials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'DataFlow Inc.',
    quote:
      'We reduced our data processing pipeline from 14 hours to 22 minutes. The AI agents handle edge cases we never thought to automate.',
    avatarInitials: 'SC',
  },
  {
    id: 't2',
    name: 'Marcus Johnson',
    role: 'CTO',
    company: 'Nexus Analytics',
    quote:
      'The workflow builder alone saved our team 40 hours a week. Combined with the analytics engine, it is the most valuable tool in our stack.',
    avatarInitials: 'MJ',
  },
  {
    id: 't3',
    name: 'Priya Patel',
    role: 'Head of Operations',
    company: 'ScaleForce',
    quote:
      'Enterprise security without the enterprise complexity. We went from POC to production in under two weeks.',
    avatarInitials: 'PP',
  },
  {
    id: 't4',
    name: 'David Kim',
    role: 'Founder & CEO',
    company: 'AutomateHQ',
    quote:
      'We evaluated 12 platforms. This was the only one where the AI actually understood our domain without custom training.',
    avatarInitials: 'DK',
  },
  {
    id: 't5',
    name: 'Elena Rodriguez',
    role: 'Director of Data Science',
    company: 'QuantumLeap',
    quote:
      'The predictive analytics engine identified revenue opportunities our team had missed for three consecutive quarters.',
    avatarInitials: 'ER',
  },
  {
    id: 't6',
    name: 'James Wright',
    role: 'Senior Engineer',
    company: 'CloudPeak',
    quote:
      'Integration was seamless. 200+ connectors and a clean API meant we were up and running on day one.',
    avatarInitials: 'JW',
  },
];
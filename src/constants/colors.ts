/**
 * Color System — Derived from the provided color palette.
 * All tokens are referenced via CSS custom properties in globals.css.
 * This module exists only for programmatic access (e.g. gradient strings).
 */

export const COLORS = {
  /** #F1F6F4 — Primary text, light background highlights */
  arcticPowder: '#F1F6F4',
  /** #FFC801 — Primary accent, CTAs, active states */
  forsythia: '#FFC801',
  /** #114C5A — Secondary dark, card backgrounds, borders */
  nocturnalExpedition: '#114C5A',
  /** #D9E8E2 — Secondary text, muted highlights */
  mysticMint: '#D9E8E2',
  /** #FF9932 — Secondary accent, gradients, hover states */
  deepSaffron: '#FF9932',
  /** #172B36 — Primary dark background */
  oceanicNoir: '#172B36',
} as const;

/** Derived gradient strings */
export const GRADIENTS = {
  heroText: `linear-gradient(135deg, ${COLORS.forsythia} 0%, ${COLORS.deepSaffron} 50%, ${COLORS.forsythia} 100%)`,
  heroBlob1: `radial-gradient(circle, ${COLORS.forsythia}33 0%, transparent 70%)`,
  heroBlob2: `radial-gradient(circle, ${COLORS.nocturnalExpedition}66 0%, transparent 70%)`,
  cardBorder: `linear-gradient(135deg, ${COLORS.forsythia}40, ${COLORS.nocturnalExpedition}40)`,
  cardGlow: `0 0 30px ${COLORS.forsythia}15`,
  ctaBackground: `linear-gradient(135deg, ${COLORS.nocturnalExpedition} 0%, ${COLORS.oceanicNoir} 100%)`,
  accentButton: `linear-gradient(135deg, ${COLORS.forsythia} 0%, ${COLORS.deepSaffron} 100%)`,
  sectionDivider: `linear-gradient(90deg, transparent, ${COLORS.nocturnalExpedition}40, transparent)`,
} as const;
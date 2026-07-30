import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

/*
  Industrial blue task surfaces.

  Every task (archive + detail) shares one cohesive professional identity:
  clean white surfaces, industrial blue accent, soft gray borders
  and a modern sans-serif stack. Per-task copy (kicker / note) still varies
  so each section keeps a little voice, but the visual language is unified.
  Tokens are delivered via CSS variables (`--tk-*`).
*/

export type TaskTheme = {
  /** short flavour word shown as an eyebrow kicker */
  kicker: string
  /** one-line mood note for the page intro */
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const INDUSTRIAL_FONT = "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

// Shared industrial palette — every task inherits this; only kicker/note differ.
const base = {
  dark: false,
  fontDisplay: INDUSTRIAL_FONT,
  fontBody: "'Inter', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
  bg: '#ffffff',
  surface: '#ffffff',
  raised: '#f5f7fa',
  text: '#2c2c2c',
  muted: '#5a6a7a',
  line: '#dce3eb',
  accent: '#0077C8',
  accentSoft: '#e8f4fc',
  onAccent: '#ffffff',
  glow: 'rgba(0,119,200,0.06)',
  radius: '0.75rem',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Industry Insights', note: 'Expert articles on bearing technology, maintenance guides, and industry trends.' },
  listing: { ...base, kicker: 'Business Directory', note: 'Find trusted bearing manufacturers, distributors, and service providers.' },
  classified: { ...base, kicker: 'Marketplace', note: 'Browse bearing equipment, spare parts, and industrial supplies.' },
  image: { ...base, kicker: 'Product Gallery', note: 'Visual showcase of precision bearings and industrial components.' },
  sbm: { ...base, kicker: 'Resources', note: 'Curated technical resources, specifications, and reference materials.' },
  pdf: { ...base, kicker: 'Technical Library', note: 'Download datasheets, catalogs, and engineering documentation.' },
  profile: { ...base, kicker: 'Companies', note: 'Discover bearing manufacturers, engineers, and industry professionals.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

/** All `--tk-*` tokens + font overrides for a task surface, ready for `style`. */
export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    // Re-point the shared article-body accent vars so post HTML (headings,
    // links) inherits this task's accent instead of the global site accent.
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}

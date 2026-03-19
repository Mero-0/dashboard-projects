import { ProjectPriority, ProjectStatus } from '@/types';

// ─── Status display config (CSS variables — used in @layer components CSS) ──

export interface StatusConfig {
  label: string;
  color: string;
  bg:    string;
}

export const STATUS_CONFIG: Record<ProjectStatus, StatusConfig> = {
  Activo:     { label: 'Activo',      color: 'var(--status-active)',    bg: 'var(--status-active-dim)'    },
  Completado: { label: 'Completado',  color: 'var(--status-completed)', bg: 'var(--status-completed-dim)' },
  'En Pausa': { label: 'En Pausa',    color: 'var(--status-paused)',    bg: 'var(--status-paused-dim)'    },
  Cancelado:  { label: 'Cancelado',   color: 'var(--status-cancelled)', bg: 'var(--status-cancelled-dim)' },
};

// ─── Status Tailwind classes ──────────────────────────────────────────────────

/** Badge display (StatusBadge component) */
export const STATUS_BADGE_CLASSES: Record<
  ProjectStatus,
  { text: string; bg: string; border: string }
> = {
  Activo:     { text: 'text-status-active',    bg: 'bg-status-active-dim',    border: 'border-[rgba(34,211,165,0.2)]'  },
  Completado: { text: 'text-status-completed', bg: 'bg-status-completed-dim', border: 'border-[rgba(108,99,255,0.2)]'  },
  'En Pausa': { text: 'text-status-paused',    bg: 'bg-status-paused-dim',    border: 'border-[rgba(245,158,11,0.2)]'  },
  Cancelado:  { text: 'text-status-cancelled', bg: 'bg-status-cancelled-dim', border: 'border-[rgba(239,68,68,0.2)]'   },
};

/** Form button — active state classes */
export const STATUS_BTN_ACTIVE: Record<
  ProjectStatus,
  { border: string; text: string; bg: string }
> = {
  Activo:     { border: 'border-status-active',    text: 'text-status-active',    bg: 'bg-status-active-dim'    },
  Completado: { border: 'border-status-completed', text: 'text-status-completed', bg: 'bg-status-completed-dim' },
  'En Pausa': { border: 'border-status-paused',    text: 'text-status-paused',    bg: 'bg-status-paused-dim'    },
  Cancelado:  { border: 'border-status-cancelled', text: 'text-status-cancelled', bg: 'bg-status-cancelled-dim' },
};

// ─── Status options ───────────────────────────────────────────────────────────

export const STATUS_OPTIONS: Array<{ value: ProjectStatus | 'Todos'; label: string }> = [
  { value: 'Todos',      label: 'Todos'      },
  { value: 'Activo',     label: 'Activo'     },
  { value: 'Completado', label: 'Completado' },
  { value: 'En Pausa',   label: 'En Pausa'   },
  { value: 'Cancelado',  label: 'Cancelado'  },
];

export const STATUS_FORM_OPTIONS: ProjectStatus[] = [
  'Activo', 'En Pausa', 'Completado', 'Cancelado',
];

// ─── Priority Tailwind classes ────────────────────────────────────────────────

/** Badge display (PriorityBadge component) */
export const PRIORITY_BADGE_CLASSES: Record<
  ProjectPriority,
  { text: string; dot: string }
> = {
  Alta:  { text: 'text-red-500',   dot: 'bg-red-500'   },
  Media: { text: 'text-amber-400', dot: 'bg-amber-400' },
  Baja:  { text: 'text-gray-500',  dot: 'bg-gray-500'  },
};

/** Form button — active state classes (includes dot bg for the priority indicator) */
export const PRIORITY_BTN_ACTIVE: Record<
  ProjectPriority,
  { border: string; text: string; bg: string; dot: string }
> = {
  Alta:  { border: 'border-red-500',   text: 'text-red-500',   bg: 'bg-red-500/10',   dot: 'bg-red-500'   },
  Media: { border: 'border-amber-400', text: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  Baja:  { border: 'border-gray-500',  text: 'text-gray-500',  bg: 'bg-gray-500/10',  dot: 'bg-gray-500'  },
};

export const PRIORITY_OPTIONS: ProjectPriority[] = ['Alta', 'Media', 'Baja'];

// ─── Avatar colour (deterministic HSL from index) ─────────────────────────────
// Returns a CSS `hsl(...)` string. Used as a CSS custom property value so that
// Tailwind can apply it via `bg-[hsl(var(--avatar-hue),60%,45%)]`.
export function avatarHue(index: number): number {
  return (index * 137 + 200) % 360;
}

// ─── Form defaults ────────────────────────────────────────────────────────────

export const INITIAL_FORM_VALUES = {
  title:       '',
  description: '',
  status:      'Activo'  as ProjectStatus,
  priority:    'Media'   as ProjectPriority,
  team:        '',
  tags:        '',
};

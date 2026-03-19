// ─── Domain Types ────────────────────────────────────────────────────────────

export type ProjectStatus = 'Activo' | 'Completado' | 'En Pausa' | 'Cancelado';
export type ProjectPriority = 'Alta' | 'Media' | 'Baja';

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  date: string; // ISO date string YYYY-MM-DD
  team: string[];
  tags: string[];
  progress: number; // 0–100
}

// ─── Form / Input Types ───────────────────────────────────────────────────────

/** Raw form values before parsing (team/tags are comma-separated strings) */
export interface NewProjectInput {
  title: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  team: string;   // comma-separated, e.g. "Ana García, Carlos López"
  tags: string;   // comma-separated, e.g. "React, TypeScript"
}

export interface FormErrors {
  title?: string;
  description?: string;
  team?: string;
}

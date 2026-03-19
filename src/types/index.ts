export type ProjectStatus = 'Activo' | 'Completado' | 'En Pausa' | 'Cancelado';
export type ProjectPriority = 'Alta' | 'Media' | 'Baja';

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  date: string;
  team: string[];
  tags: string[];
}

export interface NewProjectInput {
  title: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  team: string;
  tags: string;
}

export interface FormErrors {
  title?: string;
  description?: string;
  team?: string;
}

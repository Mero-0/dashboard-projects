import { useMemo } from 'react';
import { Project, ProjectStatus } from '@/types';

export interface FilterState {
  search:       string;
  statusFilter: ProjectStatus | 'Todos';
}

export interface ProjectStats {
  total:     number;
  active:    number;
  completed: number;
  paused:    number;
}

export function useFilteredProjects(
  projects: Project[],
  { search, statusFilter }: FilterState,
) {
  const filteredProjects = useMemo(() => {
    const query = search.toLowerCase().trim();

    return projects.filter((project) => {
      const matchesStatus =
        statusFilter === 'Todos' || project.status === statusFilter;

      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [projects, search, statusFilter]);

  const stats = useMemo<ProjectStats>(
    () => ({
      total:     projects.length,
      active:    projects.filter((p) => p.status === 'Activo').length,
      completed: projects.filter((p) => p.status === 'Completado').length,
      paused:    projects.filter((p) => p.status === 'En Pausa').length,
    }),
    [projects],
  );

  return { filteredProjects, stats };
}

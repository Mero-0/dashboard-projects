import { useMemo } from 'react';
import { Project, ProjectStatus } from '@/types';

// ─── Types ────────────────────────────────────────────────────────────────────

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

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * useFilteredProjects
 *
 * Applies text search and status filtering to a project list.
 * Uses useMemo so the filtered array is only recalculated when
 * `projects`, `search`, or `statusFilter` actually change.
 *
 * Also returns memoised stats (counts per status) derived from
 * the full (unfiltered) project list.
 */
export function useFilteredProjects(
  projects: Project[],
  { search, statusFilter }: FilterState,
) {
  // useMemo: filtered list — recalculates only when dependencies change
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

  // useMemo: summary stats — derived from the full list, not the filtered one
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

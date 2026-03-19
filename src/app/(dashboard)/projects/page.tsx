'use client';

// Projects List Page — Client Component
// Needs 'use client': useState (filters), useCallback (handlers),
// useFilteredProjects (custom hook using useMemo).

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useProjects } from '@/context/ProjectsContext';
import { useFilteredProjects } from '@/hooks/useFilteredProjects';
import { ProjectStatus } from '@/types';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectStats from '@/components/projects/ProjectStats';
import ProjectFilters from '@/components/projects/ProjectFilters';

export default function ProjectsPage() {
  const { projects } = useProjects();

  // useState: controlled filter state
  const [search,       setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'Todos'>('Todos');

  // Custom hook: filtered list + stats via useMemo
  const { filteredProjects, stats } = useFilteredProjects(projects, { search, statusFilter });

  // useCallback: stable handlers for ProjectFilters
  const handleSearchChange = useCallback((value: string) => setSearch(value), []);
  const handleStatusChange = useCallback(
    (status: ProjectStatus | 'Todos') => setStatusFilter(status),
    [],
  );

  return (
    <div className="p-8 max-w-[1200px]">
      {/* Page header */}
      <div className="animate-fade-up flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-syne text-[1.75rem] font-extrabold text-primary tracking-[-0.03em] leading-[1.1] mb-1.5">
            Proyectos
          </h1>
          <p className="text-sm text-secondary">
            {filteredProjects.length} de {projects.length} proyectos
          </p>
        </div>

        <Link
          href="/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-white rounded-lg text-sm font-semibold no-underline transition-all duration-150 hover:opacity-90 hover:-translate-y-px"
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Proyecto
        </Link>
      </div>

      <ProjectStats stats={stats} />
      <ProjectFilters
        search={search}
        statusFilter={statusFilter}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />

      {filteredProjects.length === 0 ? (
        <div className="animate-fade-in text-center py-16 px-5 text-muted">
          <svg className="mx-auto mb-4 opacity-40" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-base font-medium mb-2">No se encontraron proyectos</p>
          <p className="text-sm">
            Cambia los filtros o{' '}
            <Link href="/projects/new" className="text-accent-light no-underline">
              crea uno nuevo
            </Link>
          </p>
        </div>
      ) : (
        <div className="stagger-children grid grid-cols-fill-300 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

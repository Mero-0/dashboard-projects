'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { useProjects } from '@/context/ProjectsContext';
import { Project } from '@/types';
import { formatDate } from '@/lib/utils';
import { avatarHue } from '@/constants/projects';
import StatusBadge from '@/components/ui/StatusBadge';
import PriorityBadge from '@/components/ui/PriorityBadge';
import ProgressBar from '@/components/ui/ProgressBar';

interface ProjectDetailProps {
  staticProject: Project | null;
  id: string;
}

/**
 * ProjectDetail — Client Component
 * Checks Context first (for newly-created projects), falls back to server data.
 * Calls notFound() once hydrated if project truly doesn't exist.
 */
export default function ProjectDetail({ staticProject, id }: ProjectDetailProps) {
  const { getProjectById, hydrated } = useProjects();
  const project = getProjectById(id) ?? staticProject;

  // localStorage still loading — show minimal skeleton
  if (!project && !hydrated) {
    return (
      <div className="p-8">
        <div className="skeleton w-[140px] h-[14px] mb-6" />
        <div className="skeleton w-3/5 h-9 rounded-lg" />
      </div>
    );
  }

  // Truly not found — triggers (dashboard)/not-found.tsx (keeps Sidebar)
  if (!project) notFound();

  return (
    <div className="p-8 max-w-[860px]">
      {/* Back link */}
      <Link
        href="/projects"
        className="animate-fade-up inline-flex items-center gap-1.5 text-[0.8rem] text-muted no-underline mb-6 transition-colors duration-150 hover:text-secondary"
      >
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Volver a proyectos
      </Link>

      {/* Header */}
      <div className="animate-fade-up mb-7">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <StatusBadge status={project.status} size="md" />
          <PriorityBadge priority={project.priority} />
        </div>
        <h1 className="font-syne text-[2rem] font-extrabold text-primary tracking-[-0.03em] leading-[1.15] mb-3">
          {project.title}
        </h1>
        <p className="text-sm text-secondary leading-[1.7] max-w-[680px]">
          {project.description}
        </p>
      </div>

      {/* Metrics grid */}
      <div className="stagger-children grid grid-cols-fit-160 gap-3 mb-7">
        {/* Progress */}
        <div className="bg-surface border border-line rounded-[10px] p-4">
          <p className="text-[0.72rem] text-muted uppercase tracking-[0.06em] mb-2">Progreso</p>
          <p className="font-syne text-[2rem] font-extrabold text-accent-light leading-none mb-2">
            {project.progress}%
          </p>
          <ProgressBar value={project.progress} />
        </div>

        {/* Team count */}
        <div className="bg-surface border border-line rounded-[10px] p-4">
          <p className="text-[0.72rem] text-muted uppercase tracking-[0.06em] mb-2">Equipo</p>
          <p className="font-syne text-[2rem] font-extrabold text-status-active leading-none mb-1">
            {project.team.length}
          </p>
          <p className="text-[0.75rem] text-muted">miembros</p>
        </div>

        {/* Date */}
        <div className="bg-surface border border-line rounded-[10px] p-4">
          <p className="text-[0.72rem] text-muted uppercase tracking-[0.06em] mb-2">Fecha de inicio</p>
          <p className="text-[0.85rem] font-semibold text-primary leading-[1.4]">
            {formatDate(project.date, 'long')}
          </p>
        </div>
      </div>

      {/* Team members */}
      <section className="glass-card p-5 mb-4">
        <h2 className="font-syne text-sm font-bold text-secondary tracking-[0.06em] uppercase mb-3.5">
          Equipo
        </h2>
        <div className="flex flex-col gap-2">
          {project.team.map((member, i) => (
            <div key={member} className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[0.75rem] font-bold text-white shrink-0"
                style={{ background: `hsl(${avatarHue(i)}, 60%, 45%)` }}
              >
                {member.charAt(0)}
              </div>
              <span className="text-sm text-primary">{member}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tags */}
      {project.tags.length > 0 && (
        <section className="glass-card p-5">
          <h2 className="font-syne text-sm font-bold text-secondary tracking-[0.06em] uppercase mb-3">
            Tecnologías
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[0.8rem] font-medium px-3 py-[5px] rounded-md bg-elevated border border-line text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

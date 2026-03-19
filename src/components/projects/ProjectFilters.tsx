'use client';

import { ProjectStatus } from '@/types';
import { STATUS_OPTIONS } from '@/constants/projects';

interface ProjectFiltersProps {
  search:          string;
  statusFilter:    ProjectStatus | 'Todos';
  onSearchChange:  (value: string) => void;
  onStatusChange:  (status: ProjectStatus | 'Todos') => void;
}

/**
 * ProjectFilters — Client Component
 * Purely presentational; all state lives in the parent page.
 */
export default function ProjectFilters({
  search,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex gap-3 mb-6 flex-wrap items-center">
      {/* Text search */}
      <div className="relative flex-1 min-w-[200px] max-w-[360px]">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
          width="15" height="15" fill="none" viewBox="0 0 24 24"
          stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
        </svg>
        <input
          type="text"
          placeholder="Buscar proyectos..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="field-input pl-9"
        />
      </div>

      {/* Status pills */}
      <div className="flex gap-1.5 flex-wrap">
        {STATUS_OPTIONS.map((opt) => {
          const active = statusFilter === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onStatusChange(opt.value as ProjectStatus | 'Todos')}
              className={`
                px-3.5 py-[7px] rounded-md text-[0.8rem] border cursor-pointer transition-all duration-150
                ${active
                  ? 'font-semibold border-accent bg-accent-dim text-accent-light'
                  : 'font-normal border-line bg-transparent text-secondary hover:border-line-strong hover:text-primary'
                }
              `}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

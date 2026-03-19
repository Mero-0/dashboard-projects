import { ProjectStats as Stats } from '@/hooks/useFilteredProjects';

interface ProjectStatsProps {
  stats: Stats;
}

const STAT_ITEMS = [
  { key: 'total'     as const, label: 'Total',       color: 'text-accent-light'    },
  { key: 'active'    as const, label: 'Activos',     color: 'text-status-active'   },
  { key: 'completed' as const, label: 'Completados', color: 'text-status-completed'},
  { key: 'paused'    as const, label: 'En Pausa',    color: 'text-status-paused'   },
];

/**
 * ProjectStats — no 'use client'.
 * Receives pre-computed stats as props (from useMemo in the parent page).
 */
export default function ProjectStats({ stats }: ProjectStatsProps) {
  return (
    <div className="stagger-children grid grid-cols-fit-120 gap-3 mb-7">
      {STAT_ITEMS.map(({ key, label, color }) => (
        <div
          key={key}
          className="bg-surface border border-line rounded-[10px] px-4 py-3.5"
        >
          <p className={`font-syne text-2xl font-extrabold leading-none ${color}`}>
            {stats[key]}
          </p>
          <p className="text-[0.75rem] text-muted mt-1">{label}</p>
        </div>
      ))}
    </div>
  );
}

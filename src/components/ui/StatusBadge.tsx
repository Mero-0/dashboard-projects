import { ProjectStatus } from '@/types';
import { STATUS_BADGE_CLASSES, STATUS_CONFIG } from '@/constants/projects';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
}

/** StatusBadge — no 'use client' needed (no hooks, no interactivity) */
export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const cls   = STATUS_BADGE_CLASSES[status];
  const label = STATUS_CONFIG[status].label;

  const padding  = size === 'md' ? 'px-3.5 py-1' : 'px-2.5 py-[3px]';
  const fontSize = size === 'md' ? 'text-xs' : 'text-[0.7rem]';

  return (
    <span
      className={`
        inline-block font-semibold tracking-[0.04em] rounded-full border whitespace-nowrap
        ${fontSize} ${padding} ${cls.text} ${cls.bg} ${cls.border}
      `}
    >
      {label}
    </span>
  );
}

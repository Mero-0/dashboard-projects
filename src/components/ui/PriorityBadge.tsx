import { ProjectPriority } from '@/types';
import { PRIORITY_BADGE_CLASSES } from '@/constants/projects';

interface PriorityBadgeProps {
  priority: ProjectPriority;
}

/** PriorityBadge — no 'use client' needed */
export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const cls = PRIORITY_BADGE_CLASSES[priority];

  return (
    <span className={`inline-flex items-center gap-1 text-[0.7rem] font-medium ${cls.text}`}>
      <span className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${cls.dot}`} />
      {priority}
    </span>
  );
}

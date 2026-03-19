import Link from 'next/link';
import { Project } from '@/types';
import { formatDate } from '@/lib/utils';
import { avatarHue } from '@/constants/projects';
import StatusBadge from '@/components/ui/StatusBadge';
import PriorityBadge from '@/components/ui/PriorityBadge';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="glass-card block p-5 no-underline"
    >
      {/* Status */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <StatusBadge status={project.status} />
        <PriorityBadge priority={project.priority} />
      </div>

      {/* Title */}
      <h3 className="font-syne text-base font-bold text-primary leading-[1.3] tracking-[-0.01em] mb-2">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-[0.8rem] text-secondary leading-relaxed mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-line pt-3">
        {/* Avatars */}
        <div className="flex items-center">
          {project.team.slice(0, 3).map((member, i) => (
            <div
              key={member}
              title={member}
              className={`w-6 h-6 rounded-full border-2 border-card flex items-center justify-center text-[0.6rem] font-bold text-white relative ${i > 0 ? '-ml-1.5' : ''}`}
              style={{ background: `hsl(${avatarHue(i)}, 60%, 45%)`, zIndex: 3 - i }}
            >
              {member.charAt(0)}
            </div>
          ))}
          {project.team.length > 3 && (
            <div className="w-6 h-6 rounded-full -ml-1.5 border-2 border-card bg-elevated flex items-center justify-center text-[0.6rem] text-muted">
              +{project.team.length - 3}
            </div>
          )}
        </div>

        <span className="text-[0.72rem] text-muted">
          {formatDate(project.date)}
        </span>
      </div>
    </Link>
  );
}

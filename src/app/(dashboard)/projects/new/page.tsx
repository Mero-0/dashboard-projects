import Link from 'next/link';
import ProjectForm from '@/components/projects/ProjectForm';

// New Project Page — Server Component
// No interactivity here — all form logic lives in <ProjectForm>.
export default function NewProjectPage() {
  return (
    <div className="p-8 max-w-[680px]">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-[0.8rem] text-muted no-underline mb-7 transition-colors duration-150 hover:text-secondary"
      >
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Volver a proyectos
      </Link>

      <div className="animate-fade-up mb-8">
        <h1 className="font-syne text-[1.75rem] font-extrabold text-primary tracking-[-0.03em] mb-1.5">
          Nuevo Proyecto
        </h1>
        <p className="text-sm text-secondary">
          Completa la información para crear un nuevo proyecto.
        </p>
      </div>

      <ProjectForm />
    </div>
  );
}

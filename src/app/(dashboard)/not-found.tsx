import Link from 'next/link';

// Dashboard not-found — Server Component
// Lives inside (dashboard)/ so it renders WITH the DashboardLayout (Sidebar visible).
export default function DashboardNotFound() {
  return (
    <div className="flex-1 flex items-center justify-center px-8 py-12 min-h-[80vh]">
      <div className="animate-fade-up text-center max-w-[400px]">
        <p className="font-syne text-[6rem] font-extrabold leading-none tracking-[-0.05em] bg-gradient-to-br from-accent to-[#a78bfa] bg-clip-text text-transparent mb-2 select-none">
          404
        </p>
        <h1 className="font-syne text-[1.3rem] font-bold text-primary tracking-[-0.02em] mb-2.5">
          Proyecto no encontrado
        </h1>
        <p className="text-sm text-secondary leading-relaxed mb-7">
          El proyecto que buscas no existe o fue eliminado.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg text-sm font-semibold no-underline"
        >
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Volver a Proyectos
        </Link>
      </div>
    </div>
  );
}

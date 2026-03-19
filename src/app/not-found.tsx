import Link from 'next/link';

// Global not-found — Server Component (renders WITHOUT the Sidebar)
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-canvas relative z-10">
      <div className="text-center max-w-[420px]">
        <p className="font-syne text-[7rem] font-extrabold leading-none tracking-[-0.05em] bg-gradient-to-br from-accent to-[#a78bfa] bg-clip-text text-transparent mb-2 select-none">
          404
        </p>
        <h1 className="font-syne text-[1.4rem] font-bold text-primary tracking-[-0.02em] mb-2.5">
          Página no encontrada
        </h1>
        <p className="text-sm text-secondary leading-relaxed mb-7">
          La ruta que buscas no existe. Vuelve al panel principal.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg text-sm font-semibold no-underline"
        >
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Ir a Proyectos
        </Link>
      </div>
    </div>
  );
}

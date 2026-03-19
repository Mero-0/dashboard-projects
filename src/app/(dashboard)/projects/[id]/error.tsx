'use client';

// error.tsx — Client Component (Next.js requires Error Boundaries to be Client Components)
// Catches runtime errors within the [id] route segment.

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProjectDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // In production, forward to an error tracking service (e.g. Sentry)
    console.error('[ProjectDetail] Runtime error:', error);
  }, [error]);

  return (
    <div className="animate-fade-in p-8 max-w-[560px] flex flex-col items-start gap-5">
      <div className="w-14 h-14 rounded-[14px] bg-red-500/10 border border-red-500/30 flex items-center justify-center">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#ef4444" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>

      <div>
        <h1 className="font-syne text-2xl font-extrabold text-primary tracking-[-0.02em] mb-2">
          Algo salió mal
        </h1>
        <p className="text-sm text-secondary leading-relaxed">
          Ocurrió un error inesperado. Puedes intentar de nuevo o volver a la lista.
        </p>

        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-3 p-3 bg-elevated border border-line rounded-lg text-[0.72rem] text-red-500 overflow-x-auto whitespace-pre-wrap break-words">
            {error.message}
            {error.digest && `\n\nDigest: ${error.digest}`}
          </pre>
        )}
      </div>

      <div className="flex gap-2.5">
        <button
          onClick={reset}
          className="px-4 py-[9px] bg-accent text-white border-none rounded-lg text-sm font-semibold cursor-pointer transition-opacity duration-150 hover:opacity-85"
        >
          Intentar de nuevo
        </button>
        <Link
          href="/projects"
          className="px-4 py-[9px] bg-transparent text-secondary border border-line rounded-lg text-sm font-medium no-underline transition-all duration-150 hover:border-line-strong hover:text-primary"
        >
          Volver a proyectos
        </Link>
      </div>
    </div>
  );
}

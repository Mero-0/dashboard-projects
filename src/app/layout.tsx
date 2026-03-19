import type { Metadata } from 'next';
import { Syne, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ProjectsProvider } from '@/context/ProjectsContext';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'ProjecTrack — Dashboard',
  description: 'Panel de gestión de proyectos moderno con Next.js 14',
};

// Root Layout — Server Component
// Injects optimized fonts via next/font (zero layout shift) and wraps
// the entire app in the ProjectsProvider for global state.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased">
        <ProjectsProvider>{children}</ProjectsProvider>
      </body>
    </html>
  );
}

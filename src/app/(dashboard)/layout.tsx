import Sidebar from '@/components/layout/Sidebar';

// Dashboard Layout — Server Component
// (dashboard) route group — does NOT affect URLs.
// Renders the persistent Sidebar alongside every child page.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen relative z-10">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

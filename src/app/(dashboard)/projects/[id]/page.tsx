// Project Detail Page — async Server Component
// Path: app/(dashboard)/projects/[id]/page.tsx
//
// WHY async Server Component (not Client):
//   loading.tsx works via React Suspense. Next.js wraps each route segment in
//   <Suspense>. The fallback (loading.tsx) shows only when the component inside
//   *suspends* — which happens when a Server Component performs an `await`.
//   A 'use client' component reading from Context synchronously never suspends,
//   so loading.tsx would never appear.
//
// HOW newly-created projects are handled:
//   The server fetch only covers static mock data. Projects created at runtime
//   live in Context + localStorage. ProjectDetail (Client Component) checks
//   the Context after hydration and calls notFound() if needed.

import { MOCK_PROJECTS, getProjectById } from '@/lib/data';
import ProjectDetail from '@/components/projects/ProjectDetail';

// Simulate async data fetch (e.g. a real DB query in production).
// The await makes this component suspend → triggers loading.tsx.
async function fetchProject(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return getProjectById(id) ?? null;
}

// generateStaticParams — tells Next.js which [id] values to pre-render at
// build time. Uses a top-level import (not require()) as required by ESM.
export function generateStaticParams() {
  return MOCK_PROJECTS.map((p) => ({ id: p.id }));
}

// In Next.js 14 params is a plain synchronous object (async params = Next.js 15+)
interface Props {
  params: { id: string };
}

export default async function ProjectDetailPage({ params }: Props) {
  const staticProject = await fetchProject(params.id);

  // Pass server data to the Client Component.
  // ProjectDetail handles the not-found logic client-side (after Context hydrates)
  // so that newly-created projects (only in localStorage) aren't incorrectly 404'd.
  return <ProjectDetail staticProject={staticProject} id={params.id} />;
}

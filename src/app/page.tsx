import { redirect } from 'next/navigation';

// Root page — Server Component
// Immediately redirects to the projects dashboard.
export default function HomePage() {
  redirect('/projects');
}

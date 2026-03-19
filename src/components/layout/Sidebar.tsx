'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  href:   string;
  label:  string;
  icon:   React.ReactNode;
  exact?: boolean;
}

// Module-level icon components — stable identity, not recreated on each render
const FolderIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
  </svg>
);
const PlusIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const NAV_ITEMS: NavItem[] = [
  { href: '/projects',     label: 'Proyectos',     icon: <FolderIcon />, exact: true },
  { href: '/projects/new', label: 'Nuevo Proyecto', icon: <PlusIcon />  },
];

/**
 * Sidebar — Client Component
 * Needs 'use client' for usePathname() to highlight the active link.
 */
export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <aside className="w-[220px] min-h-screen bg-surface border-r border-line flex flex-col sticky top-0 shrink-0">
      {/* Brand */}
      <div className="px-5 pt-6 pb-5 border-b border-line">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
          </div>
          <span className="font-syne text-base font-bold text-primary tracking-[-0.02em]">
            ProjecTrack
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 py-4 flex-1">
        <p className="text-[0.65rem] font-semibold tracking-[0.1em] text-muted uppercase px-2 mb-2">
          Menú
        </p>
        <ul className="list-none flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href} className="relative">
                {active && <span className="sidebar-link-active" />}
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-2.5 px-3 py-[9px] rounded-lg text-sm no-underline transition-all duration-150
                    ${active
                      ? 'font-semibold text-primary bg-accent-dim'
                      : 'font-normal text-secondary bg-transparent hover:bg-elevated hover:text-primary'
                    }
                  `}
                >
                  <span className={`flex ${active ? 'text-accent-light' : ''}`}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User footer */}
      <div className="px-5 py-4 border-t border-line">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent to-[#a78bfa] flex items-center justify-center text-[0.7rem] font-bold text-white shrink-0">
            A
          </div>
          <div>
            <p className="text-[0.8rem] font-medium text-primary leading-[1.2]">Admin</p>
            <p className="text-[0.7rem] text-muted">admin@empresa.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

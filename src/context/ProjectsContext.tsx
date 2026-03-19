'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { MOCK_PROJECTS } from '@/lib/data';
import { parseCommaSeparated } from '@/lib/utils';
import { Project, NewProjectInput } from '@/types';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectsContextValue {
  projects: Project[];
  /**
   * True once the initial localStorage read has completed (client-side only).
   * Use this flag to distinguish "project not found" from "data still loading".
   */
  hydrated: boolean;
  addProject: (input: NewProjectInput) => Project;
  getProjectById: (id: string) => Project | undefined;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

const STORAGE_KEY = 'dashboard_projects';

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [hydrated, setHydrated] = useState(false);

  // useEffect ① — load persisted data from localStorage on mount.
  // Runs client-side only; avoids SSR hydration mismatches.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProjects(JSON.parse(stored));
    } catch {
      // Corrupted data — keep mock data as fallback
    }
    setHydrated(true);
  }, []);

  // useEffect ② — persist projects to localStorage on every change,
  // but only after hydration so we don't overwrite stored data on first render.
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }
  }, [projects, hydrated]);

  // useCallback — stable reference, no external deps
  const addProject = useCallback((input: NewProjectInput): Project => {
    const newProject: Project = {
      id:          Date.now().toString(),
      title:       input.title.trim(),
      description: input.description.trim(),
      status:      input.status,
      priority:    input.priority,
      date:        new Date().toISOString().split('T')[0],
      team:        parseCommaSeparated(input.team),
      tags:        parseCommaSeparated(input.tags),
      progress:    0,
    };
    setProjects((prev) => [newProject, ...prev]);
    return newProject;
  }, []);

  // useCallback — re-memoized when projects array changes
  const getProjectById = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects],
  );

  return (
    <ProjectsContext.Provider
      value={{ projects, hydrated, addProject, getProjectById }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) {
    throw new Error('useProjects must be used inside <ProjectsProvider>');
  }
  return ctx;
}

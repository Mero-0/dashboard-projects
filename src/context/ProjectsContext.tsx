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

interface ProjectsContextValue {
  projects: Project[];
  hydrated: boolean;
  addProject: (input: NewProjectInput) => Project;
  getProjectById: (id: string) => Project | undefined;
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

const STORAGE_KEY = 'dashboard_projects';

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProjects(JSON.parse(stored));
    } catch {
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }
  }, [projects, hydrated]);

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
    };
    setProjects((prev) => [newProject, ...prev]);
    return newProject;
  }, []);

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

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) {
    throw new Error('useProjects must be used inside <ProjectsProvider>');
  }
  return ctx;
}

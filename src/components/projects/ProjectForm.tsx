'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useProjects } from '@/context/ProjectsContext';
import {
  STATUS_CONFIG,
  STATUS_FORM_OPTIONS,
  STATUS_BTN_ACTIVE,
  PRIORITY_OPTIONS,
  PRIORITY_BTN_ACTIVE,
  INITIAL_FORM_VALUES,
} from '@/constants/projects';
import { NewProjectInput, ProjectStatus, ProjectPriority, FormErrors } from '@/types';

// ─── Sub-components (module-level for stable identity across renders) ─────────

function FieldLabel({ text, required }: { text: string; required?: boolean }) {
  return (
    <label className="block text-[0.8rem] font-semibold text-secondary tracking-[0.02em] mb-1.5">
      {text}
      {required && <span className="text-accent-light ml-[3px]">*</span>}
    </label>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-[0.75rem] text-red-500 mt-[5px]">{msg}</p>;
}

// ─── Main component ───────────────────────────────────────────────────────────

/**
 * ProjectForm — Client Component
 * Self-contained. Uses useState, useEffect, useCallback.
 * On submit: navigates to the new project's detail page.
 */
export default function ProjectForm() {
  const router         = useRouter();
  const { addProject } = useProjects();
  const titleRef       = useRef<HTMLInputElement>(null);

  const [form,       setForm]       = useState<NewProjectInput>(INITIAL_FORM_VALUES);
  const [errors,     setErrors]     = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success,    setSuccess]    = useState(false);

  // useEffect: autofocus on mount
  useEffect(() => { titleRef.current?.focus(); }, []);

  // useCallback: generic field handler
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm((prev)   => ({ ...prev, [name]: value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
    [],
  );

  // useCallback: status pill selection
  const handleStatusSelect = useCallback((status: ProjectStatus) => {
    setForm((prev) => ({ ...prev, status }));
  }, []);

  // useCallback: priority pill selection
  const handlePrioritySelect = useCallback((priority: ProjectPriority) => {
    setForm((prev) => ({ ...prev, priority }));
  }, []);

  // useCallback: submit — validation inlined so all deps are explicit
  const handleSubmit = useCallback(async () => {
    const newErrors: FormErrors = {};
    if (!form.title.trim())
      newErrors.title = 'El título es obligatorio.';
    else if (form.title.trim().length < 4)
      newErrors.title = 'Debe tener al menos 4 caracteres.';
    if (!form.description.trim())
      newErrors.description = 'La descripción es obligatoria.';
    else if (form.description.trim().length < 10)
      newErrors.description = 'Debe tener al menos 10 caracteres.';
    if (!form.team.trim())
      newErrors.team = 'Agrega al menos un miembro del equipo.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newProject = addProject(form);
    setSuccess(true);
    setTimeout(() => router.push(`/projects/${newProject.id}`), 800);
  }, [form, addProject, router]);

  const btnBase = 'px-3.5 py-[7px] rounded-md text-[0.8rem] border cursor-pointer transition-all duration-150';
  const btnInactive = 'border-line bg-transparent text-secondary';

  return (
    <div className="glass-card animate-fade-up p-7 flex flex-col gap-5">
      {/* Title */}
      <div>
        <FieldLabel text="Título del proyecto" required />
        <input
          ref={titleRef}
          name="title"
          type="text"
          className={`field-input ${errors.title ? 'border-red-500' : ''}`}
          placeholder="ej: Rediseño Landing Page Q3"
          value={form.title}
          onChange={handleChange}
        />
        <FieldError msg={errors.title} />
      </div>

      {/* Description */}
      <div>
        <FieldLabel text="Descripción" required />
        <textarea
          name="description"
          className={`field-input resize-y ${errors.description ? 'border-red-500' : ''}`}
          placeholder="Describe el objetivo, alcance y contexto del proyecto..."
          value={form.description}
          onChange={handleChange}
          rows={4}
        />
        <FieldError msg={errors.description} />
      </div>

      {/* Status */}
      <div>
        <FieldLabel text="Estado" />
        <div className="flex gap-2 flex-wrap">
          {STATUS_FORM_OPTIONS.map((s) => {
            const active = form.status === s;
            const cls    = STATUS_BTN_ACTIVE[s];
            return (
              <button
                key={s}
                type="button"
                onClick={() => handleStatusSelect(s)}
                className={`
                  ${btnBase}
                  ${active
                    ? `font-semibold ${cls.border} ${cls.text} ${cls.bg}`
                    : `font-normal ${btnInactive}`}
                `}
              >
                {STATUS_CONFIG[s].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Priority */}
      <div>
        <FieldLabel text="Prioridad" />
        <div className="flex gap-2">
          {PRIORITY_OPTIONS.map((p) => {
            const active = form.priority === p;
            const cls    = PRIORITY_BTN_ACTIVE[p];
            return (
              <button
                key={p}
                type="button"
                onClick={() => handlePrioritySelect(p)}
                className={`
                  ${btnBase} flex items-center gap-[5px]
                  ${active
                    ? `font-semibold ${cls.border} ${cls.text} ${cls.bg}`
                    : `font-normal ${btnInactive}`}
                `}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${active ? cls.dot : 'bg-muted'}`}
                />
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* Team */}
      <div>
        <FieldLabel text="Equipo" required />
        <input
          name="team"
          type="text"
          className={`field-input ${errors.team ? 'border-red-500' : ''}`}
          placeholder="Ana García, Carlos López, María Torres"
          value={form.team}
          onChange={handleChange}
        />
        <p className="text-[0.72rem] text-muted mt-[5px]">Separa los nombres con comas</p>
        <FieldError msg={errors.team} />
      </div>

      {/* Tags */}
      <div>
        <FieldLabel text="Tecnologías / Tags" />
        <input
          name="tags"
          type="text"
          className="field-input"
          placeholder="React, TypeScript, Tailwind"
          value={form.tags}
          onChange={handleChange}
        />
        <p className="text-[0.72rem] text-muted mt-[5px]">Separa los tags con comas</p>
      </div>

      {/* Submit */}
      <div className="pt-1">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting || success}
          className={`
            w-full py-3 rounded-lg text-[0.9rem] font-bold font-syne tracking-[-0.01em]
            flex items-center justify-center gap-2 border-none
            transition-all duration-200 cursor-pointer
            ${success    ? 'bg-status-active text-white cursor-not-allowed'
            : submitting ? 'bg-accent text-white opacity-75 cursor-not-allowed'
            :              'bg-accent text-white hover:opacity-90'}
          `}
        >
          {success ? (
            <>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              ¡Proyecto creado! Redirigiendo...
            </>
          ) : submitting ? (
            <>
              <svg className="animate-spin-btn" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0114.7-5.7M20 15a9 9 0 01-14.7 5.7" />
              </svg>
              Creando proyecto...
            </>
          ) : (
            <>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Crear Proyecto
            </>
          )}
        </button>
      </div>
    </div>
  );
}

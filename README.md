# 🚀 ProjecTrack — Dashboard de Gestión de Proyectos

Panel de administración de proyectos construido con **Next.js 14 (App Router)**, **TypeScript** y **Tailwind CSS**, con una estructura de carpetas profesional y escalable bajo `src/`.

---

## 🗂 Estructura del proyecto

```
src/
├── app/                                  # Next.js App Router — páginas lean (solo routing)
│   ├── layout.tsx                        # Root Layout: fuentes + ProjectsProvider
│   ├── page.tsx                          # Redirect → /projects
│   ├── not-found.tsx                     # 404 global (fuera del dashboard)
│   ├── globals.css                       # Design system, CSS vars, animaciones
│   └── (dashboard)/                      # Route group — no afecta la URL
│       ├── layout.tsx                    # Dashboard Layout + Sidebar persistente
│       ├── not-found.tsx                 # 404 dentro del dashboard (mantiene Sidebar)
│       └── projects/
│           ├── page.tsx                  # Lista de proyectos
│           ├── new/
│           │   └── page.tsx              # Página crear proyecto
│           └── [id]/
│               ├── page.tsx              # Detalle — async Server Component
│               ├── loading.tsx           # Skeleton (se activa via Suspense)
│               └── error.tsx             # Error boundary
│
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx                   # Sidebar con navegación activa
│   ├── ui/                               # Átomos reutilizables sin lógica de negocio
│   │   ├── StatusBadge.tsx               # Pill de estado del proyecto
│   │   ├── PriorityBadge.tsx             # Indicador de prioridad
│   │   └── ProgressBar.tsx               # Barra de progreso
│   └── projects/                         # Componentes específicos del dominio
│       ├── ProjectCard.tsx               # Tarjeta de la lista
│       ├── ProjectDetail.tsx             # Vista de detalle completa
│       ├── ProjectFilters.tsx            # Barra de búsqueda + filtros de estado
│       ├── ProjectForm.tsx               # Formulario crear proyecto
│       └── ProjectStats.tsx              # Resumen de contadores
│
├── context/
│   └── ProjectsContext.tsx               # Estado global + localStorage sync
│
├── hooks/
│   └── useFilteredProjects.ts            # useMemo para filtrado y stats
│
├── lib/
│   ├── data.ts                           # Mock data + getProjectById()
│   └── utils.ts                          # formatDate, parseCommaSeparated, avatarColor
│
├── types/
│   └── index.ts                          # Project, ProjectStatus, NewProjectInput…
│
└── constants/
    └── projects.ts                       # STATUS_CONFIG, PRIORITY_COLOR, opciones de form
```

---

## ✅ Requisitos del challenge

| Requisito | Estado |
|---|---|
| Next.js App Router (`app/`, no `pages/`) | ✅ |
| Route Group `(dashboard)` sin afectar URL | ✅ |
| Root Layout + Dashboard Layout anidado | ✅ |
| Sidebar persistente entre rutas | ✅ |
| Ruta dinámica `[id]` | ✅ |
| `useState` | ✅ filtros, formulario, estados de submit |
| `useEffect` | ✅ localStorage sync, autofocus |
| `useMemo` | ✅ lista filtrada + stats (en `useFilteredProjects`) |
| `useCallback` | ✅ handlers de filtros y formulario |
| Server vs Client Components documentados | ✅ |
| `loading.tsx` en ruta dinámica | ✅ async Server Component → Suspense |
| `error.tsx` en ruta dinámica | ✅ |
| TypeScript strict | ✅ |
| Datos mockeados (sin backend real) | ✅ `lib/data.ts` |
| Lista con tarjetas (Título, Estado, Fecha) | ✅ |
| Detalle con información extendida | ✅ |
| Crear proyecto con persistencia | ✅ localStorage |
| Filtrado por estado + búsqueda de texto | ✅ |
| README con instrucciones | ✅ |

---

## 🚀 Instalación y ejecución

### Prerrequisitos
- **Node.js** >= 18.17.0
- **npm** >= 9

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/project-dashboard.git
cd project-dashboard
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Modo desarrollo
```bash
npm run dev
# → http://localhost:3000
```

### 4. Build de producción
```bash
npm run build
npm start
```

### 5. Verificar tipos
```bash
npm run type-check
```

---

## 💡 Decisiones de arquitectura

### Server vs Client Components

| Archivo | Tipo | Razón |
|---|---|---|
| `app/layout.tsx` | Server | Solo HTML + metadata, sin estado |
| `app/(dashboard)/layout.tsx` | Server | Solo composición de layout |
| `app/(dashboard)/projects/[id]/page.tsx` | **async Server** | `await` hace que Suspense active `loading.tsx` |
| `app/(dashboard)/projects/new/page.tsx` | Server | No tiene interactividad propia; delega a `ProjectForm` |
| `loading.tsx`, `not-found.tsx` | Server | Solo markup estático |
| `components/layout/Sidebar.tsx` | Client | Necesita `usePathname` |
| `app/(dashboard)/projects/page.tsx` | Client | `useState`, `useCallback`, `useFilteredProjects` |
| `components/projects/ProjectForm.tsx` | Client | Formulario controlado completo |
| `components/projects/ProjectDetail.tsx` | Client | Lee Context + llama `notFound()` |
| `context/ProjectsContext.tsx` | Client | `useState` + `useEffect` (localStorage) |
| `error.tsx` | Client | Requisito de Next.js para Error Boundaries |
| Todos los demás components | ninguna directiva | Compatibles en ambos contextos |

### Separación de responsabilidades

- **`app/`** — Solo routing. Las páginas son lo más delgadas posible.
- **`components/ui/`** — Átomos sin lógica de negocio (`StatusBadge`, `ProgressBar`…).
- **`components/projects/`** — Componentes del dominio que usan los átomos.
- **`hooks/`** — Lógica reutilizable extraída de los componentes (`useFilteredProjects`).
- **`constants/`** — Toda configuración de display centralizada (`STATUS_CONFIG`, etc.).
- **`lib/utils.ts`** — Funciones puras sin dependencias de React.

### Flujo del detalle de proyecto

```
[id]/page.tsx (async Server)
  → await fetchProject(id)   ← suspende → loading.tsx visible
  → <ProjectDetail staticProject={data} id={id} />
      → getProjectById(id) desde Context (proyectos nuevos)
      → !hydrated → skeleton breve
      → hydrated && !project → notFound() → (dashboard)/not-found.tsx
      → project found → renderiza UI completa
```

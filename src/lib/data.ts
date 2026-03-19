import { Project } from '@/types';

// ─── Mock Data ────────────────────────────────────────────────────────────────
// In a real application this would be replaced by database queries or API calls.
// The data shape matches the Project interface exactly.

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Rediseño de Plataforma E-commerce',
    description:
      'Migración completa del frontend legacy a Next.js 14 con App Router. Incluye optimización de imágenes, mejoras de SEO, sistema de carrito con estado persistente y checkout multi-paso. El objetivo principal es mejorar el Core Web Vitals y la tasa de conversión en al menos un 20%.',
    status:   'Activo',
    priority: 'Alta',
    date:     '2024-03-15',
    team:     ['Ana García', 'Carlos López', 'María Torres'],
    tags:     ['Next.js', 'TypeScript', 'Tailwind'],
    progress: 65,
  },
  {
    id: '2',
    title: 'API de Pagos — Integración Stripe',
    description:
      'Desarrollo de microservicio para procesar pagos recurrentes y únicos usando Stripe. Contempla webhooks para eventos de pago, panel de facturación para clientes, reembolsos automáticos y reportes de ingresos en tiempo real.',
    status:   'Completado',
    priority: 'Alta',
    date:     '2024-01-20',
    team:     ['Luis Martínez', 'Sofía Ramírez'],
    tags:     ['Node.js', 'Stripe', 'PostgreSQL'],
    progress: 100,
  },
  {
    id: '3',
    title: 'App Móvil — Gestión de Inventario',
    description:
      'Aplicación React Native para control de inventario en tiempo real. Incluye escáner de código de barras, alertas de stock bajo, historial de movimientos y sincronización offline-first con resolución de conflictos.',
    status:   'En Pausa',
    priority: 'Media',
    date:     '2024-02-10',
    team:     ['Pedro Jiménez', 'Laura Sánchez', 'David Chen'],
    tags:     ['React Native', 'Expo', 'Supabase'],
    progress: 40,
  },
  {
    id: '4',
    title: 'Dashboard Analytics — BI Interno',
    description:
      'Panel de Business Intelligence para visualizar KPIs del negocio: ventas, retención, churn y LTV. Integración con Google Analytics 4, Mixpanel y base de datos propia. Reportes exportables a PDF y Excel.',
    status:   'Activo',
    priority: 'Media',
    date:     '2024-04-01',
    team:     ['Elena Vargas', 'Tomás Herrera'],
    tags:     ['React', 'D3.js', 'Python'],
    progress: 30,
  },
  {
    id: '5',
    title: 'Sistema de Autenticación SSO',
    description:
      'Implementación de Single Sign-On corporativo usando OAuth 2.0 y OpenID Connect. Soporte para múltiples providers (Google, Microsoft, GitHub), MFA obligatorio, gestión de sesiones y auditoría de accesos.',
    status:   'Completado',
    priority: 'Alta',
    date:     '2023-11-30',
    team:     ['Roberto Fuentes'],
    tags:     ['Auth.js', 'OAuth', 'Security'],
    progress: 100,
  },
  {
    id: '6',
    title: 'Infraestructura Cloud — AWS Migration',
    description:
      'Migración de servidores on-premise a AWS usando arquitectura serverless. Comprende Lambda, RDS Aurora, S3, CloudFront y configuración de pipelines CI/CD con GitHub Actions y Terraform para IaC.',
    status:   'Cancelado',
    priority: 'Baja',
    date:     '2024-02-28',
    team:     ['Andrés Molina', 'Patricia Vega', 'Juan Reyes'],
    tags:     ['AWS', 'Terraform', 'Docker'],
    progress: 15,
  },
];

// ─── Data Access ──────────────────────────────────────────────────────────────

export function getProjectById(id: string): Project | undefined {
  return MOCK_PROJECTS.find((p) => p.id === id);
}

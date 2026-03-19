// ─── Date ─────────────────────────────────────────────────────────────────────

export function formatDate(dateStr: string, style: 'short' | 'long' = 'short'): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return date.toLocaleDateString('es-ES', style === 'long'
    ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
    : { day: '2-digit', month: 'short', year: 'numeric' });
}

// ─── String ───────────────────────────────────────────────────────────────────

export function parseCommaSeparated(value: string): string[] {
  return value.split(',').map((s) => s.trim()).filter(Boolean);
}

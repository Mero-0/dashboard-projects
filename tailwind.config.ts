import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/context/**/*.{js,ts,jsx,tsx,mdx}',
    './src/hooks/**/*.{js,ts,jsx,tsx,mdx}',
    // constants/ contains Tailwind class strings used dynamically (STATUS_BADGE_CLASSES,
    // PRIORITY_BADGE_CLASSES, etc). Without this entry Tailwind's purge step would
    // remove every class referenced only from these files in production builds.
    './src/constants/**/*.{js,ts,jsx,tsx}',
    // lib/ and types/ don't currently have class strings, but including them
    // is zero-cost and prevents future regressions if classes are added there.
    './src/lib/**/*.{js,ts,jsx,tsx}',
    './src/types/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // ─── Design-system colours (all backed by CSS variables) ──────────────
      colors: {
        // Backgrounds
        canvas:   'var(--bg-base)',
        surface:  'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        card:     'var(--bg-card)',

        // Borders
        line: {
          DEFAULT: 'var(--border)',
          strong:  'var(--border-strong)',
        },

        // Accent
        accent: {
          DEFAULT: 'var(--accent)',
          light:   'var(--accent-light)',
          dim:     'var(--accent-dim)',
        },

        // Text (no collision with Tailwind defaults in v3)
        primary:   'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted:     'var(--text-muted)',

        // Status colours
        status: {
          active:         'var(--status-active)',
          'active-dim':   'var(--status-active-dim)',
          completed:      'var(--status-completed)',
          'completed-dim':'var(--status-completed-dim)',
          paused:         'var(--status-paused)',
          'paused-dim':   'var(--status-paused-dim)',
          cancelled:      'var(--status-cancelled)',
          'cancelled-dim':'var(--status-cancelled-dim)',
        },
      },

      // ─── Typography ────────────────────────────────────────────────────────
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },

      // ─── Responsive grid helpers ───────────────────────────────────────────
      gridTemplateColumns: {
        'fill-300': 'repeat(auto-fill, minmax(300px, 1fr))',
        'fit-120':  'repeat(auto-fit,  minmax(120px, 1fr))',
        'fit-160':  'repeat(auto-fit,  minmax(160px, 1fr))',
      },
    },
  },
  plugins: [],
};

export default config;

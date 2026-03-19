import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/context/**/*.{js,ts,jsx,tsx,mdx}',
    './src/hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './src/constants/**/*.{js,ts,jsx,tsx}',
    './src/lib/**/*.{js,ts,jsx,tsx}',
    './src/types/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas:   'var(--bg-base)',
        surface:  'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        card:     'var(--bg-card)',

        line: {
          DEFAULT: 'var(--border)',
          strong:  'var(--border-strong)',
        },

        accent: {
          DEFAULT: 'var(--accent)',
          light:   'var(--accent-light)',
          dim:     'var(--accent-dim)',
        },

        primary:   'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted:     'var(--text-muted)',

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

      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },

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

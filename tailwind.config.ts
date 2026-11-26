import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Open Sauce Sans', 'DM Sans', 'sans-serif'],
        wide: ['Archivo Black', 'Arial Black', 'sans-serif'],
        'wide-md': ['DM Sans', 'sans-serif'],
        hand: ['Permanent Marker', 'cursive'],
      },
      colors: {
        paper: '#F5F3ED',
        ink: {
          DEFAULT: '#111211',
          foreground: '#F7F5EF',
        },
        selection: '#EF2939',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        muted: {
          foreground: 'hsl(var(--muted-foreground))',
        },
        border: 'hsl(var(--border))',
      },
    },
  },
} satisfies Config;

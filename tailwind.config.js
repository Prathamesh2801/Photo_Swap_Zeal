/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas:      'var(--color-canvas)',
        surface:     'var(--color-surface)',
        'surface-alt':'var(--color-surface-alt)',
        border:      'var(--color-border)',
        'border-soft':'var(--color-border-soft)',

        ink:         'var(--color-ink)',
        'ink-muted': 'var(--color-ink-muted)',
        'ink-faint': 'var(--color-ink-faint)',

        accent:      'var(--color-accent)',
        'accent-light':'var(--color-accent-light)',
        'accent-dim':'var(--color-accent-dim)',

        sage:        'var(--color-sage)',
        'sage-light':'var(--color-sage-light)',
        'sage-dim':  'var(--color-sage-dim)',

        error:       'var(--color-error)',
        'error-dim': 'var(--color-error-dim)',
        success:     'var(--color-success)',
        'success-dim':'var(--color-success-dim)',
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        sm:     'var(--shadow-sm)',
        md:     'var(--shadow-md)',
        lg:     'var(--shadow-lg)',
        accent: 'var(--shadow-accent)',
      },
      borderRadius: {
        DEFAULT: '10px',
        lg:      '16px',
        xl:      '24px',
      },
    },
  },
  plugins: [],
};
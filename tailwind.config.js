/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#101310',
        surface: '#171B17',
        deep: '#0A0B0A',
        ink: '#F3F4F1',
        muted: '#A4ACA1',
        faint: '#737B72',
        line: '#303A30',
        lime: '#B5D96A',
        'accent-lime': '#B5D96A',
        'accent-slate': '#8A9CBA',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        hero: [
          'clamp(2.35rem, 5.5vw, 6.5rem)',
          { lineHeight: '0.95', letterSpacing: '-0.03em' },
        ],
        section: [
          'clamp(2.25rem, 4.5vw, 4.5rem)',
          { lineHeight: '1.05', letterSpacing: '-0.02em' },
        ],
        project: [
          'clamp(1.75rem, 2.8vw, 2.5rem)',
          { lineHeight: '1.1', letterSpacing: '-0.02em' },
        ],
        fluid: [
          'clamp(0.95rem, 1.1vw, 1.125rem)',
          { lineHeight: '1.7' },
        ],
        technical: [
          '0.75rem',
          { lineHeight: '1.2', letterSpacing: '0.14em' },
        ],
        micro: [
          '0.6875rem',
          { lineHeight: '1.3', letterSpacing: '0.14em' },
        ],
      },
      letterSpacing: {
        display: '-0.03em',
        technical: '0.14em',
      },
      maxWidth: {
        content: '1440px',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        orbit: {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.82)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        flow: {
          to: { 'stroke-dashoffset': '-32' },
        },
        scan: {
          '0%, 100%': { transform: 'translate3d(0, -42px, 0)' },
          '50%': { transform: 'translate3d(0, 46px, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        orbit: 'orbit 60s linear infinite',
        'orbit-reverse': 'orbit 90s linear infinite reverse',
        'pulse-dot': 'pulse-dot 2.4s ease-in-out infinite',
        drift: 'drift 8s ease-in-out infinite',
        flow: 'flow 1.6s linear infinite',
        scan: 'scan 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#05070D',
          900: '#0A0E1A',
          800: '#10162A',
          700: '#1A2238',
        },
        cyan: {
          glow: '#38E8E0',
        },
        violet: {
          glow: '#9D6BFF',
        },
        amber: {
          glow: '#FFB454',
        },
        rose: {
          glow: '#FF5C7A',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(56,232,224,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56,232,224,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(56,232,224,0.35)',
        'glow-violet': '0 0 20px rgba(157,107,255,0.35)',
        'glow-rose': '0 0 20px rgba(255,92,122,0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 6s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

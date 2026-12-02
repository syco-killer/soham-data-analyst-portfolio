/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#050510',
          900: '#0A0A18',
          800: '#111126',
          700: '#181836',
        },
        neon: {
          blue: '#00C8FF',
          cyan: '#00F5FF',
          purple: '#8B5CF6',
          violet: '#A855F7',
        },
        ink: {
          primary: '#F5F7FF',
          secondary: '#A1A1B5',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 24px rgba(0, 245, 255, 0.22)',
        'neon-purple': '0 0 28px rgba(139, 92, 246, 0.25)',
        'glass': '0 20px 50px rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

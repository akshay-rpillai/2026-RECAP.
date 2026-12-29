/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#050507',
        charcoal: '#0c0d12',
      },
      backgroundImage: {
        'radial-spotlight':
          'radial-gradient(circle at 50% 0%, rgba(251, 191, 36, 0.12), transparent 55%)',
      },
    },
  },
  plugins: [],
};

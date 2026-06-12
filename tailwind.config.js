/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        serif: ['"Lora"', 'Georgia', 'serif'],
      },
      colors: {
        editor: {
          bg:      '#1e1e2e',
          surface: '#252535',
          border:  '#313145',
          text:    '#cdd6f4',
          muted:   '#585b70',
          accent:  '#89b4fa',
          line:    '#2a2a3e',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  safelist: [
    // Classes toggled dynamically via classList.toggle() in layout.js, which the
    // Tailwind content scanner won't otherwise see as static strings.
    'bg-ink/95', 'backdrop-blur', 'border-b', 'border-white/5', 'py-3', 'bg-transparent', 'py-5',
    'hidden', 'block'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0e1320',
        navy: {
          DEFAULT: '#161c2b',
          light: '#1e2536',
          lighter: '#2a3245'
        },
        brass: {
          DEFAULT: '#c8a24a',
          soft: '#d8bd7e',
          dark: '#a5822f'
        },
        muted: '#9aa1b1'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
};

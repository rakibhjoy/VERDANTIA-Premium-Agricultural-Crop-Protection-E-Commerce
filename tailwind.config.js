/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#123D2B',
        emerald: {
          brand: '#16794A',
        },
        fresh: '#65B84A',
        ivory: '#F7F5EC',
        cream: '#EDE9D9',
        charcoal: '#202A23',
        gold: '#E6B94F',
        lime: {
          soft: '#C6DE85',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        eyebrow: '0.2em',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};


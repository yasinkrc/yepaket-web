/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EA',
        ink: '#08201B',
        pine: {
          50: '#EAF5F1',
          100: '#CFE9E0',
          200: '#9FD3C3',
          300: '#63B4A0',
          400: '#2F8E77',
          500: '#166E5A',
          600: '#0E5748',
          700: '#0C463A',
          800: '#0A392F',
          900: '#082C25',
          950: '#041F1A',
        },
        sun: {
          300: '#FFE08A',
          400: '#FFD24E',
          500: '#F5C13B',
        },
        sprout: '#C7F04B',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        '6xl': '72rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

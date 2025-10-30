/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7E8',
        magic: {
          blue: '#7BBBE6',
          navy: '#23425B'
        },
        golden: '#F5C85B',
        rose: '#F4A1B2',
        mint: '#BFE3CC',
        ink: '#2B2B2B'
      },
      fontFamily: {
        display: ["'Grand Hotel'", 'cursive'],
        sans: ["Nunito", 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 8px 20px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms')
  ]
};

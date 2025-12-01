/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores principales basados en tu logo
        'brown-primary': '#795548',
        'green-secondary': '#4A5D3B',
        'green-accent': '#5D7D3C',
        
        // Alias para uso rápido
        primary: '#795548',
        secondary: '#4A5D3B',
        accent: '#5D7D3C',
        
        // Tonos más claros
        'brown-light': '#A1887F',
        'brown-lightest': '#D7CCC8',
        'green-light': '#8BC34A',
        'green-lightest': '#C5E1A5',
        
        // Neutros
        'text-dark': '#2C3E2F',
        'text-light': '#5D4037',
        'light-gray': '#F5F5F6',
        'medium-gray': '#E0E0E0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
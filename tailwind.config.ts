import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        spotify: {
          bg: '#121212',
          card: '#181818',
          hover: '#282828',
          green: '#1DB954',
          text: '#FFFFFF',
          'text-secondary': '#B3B3B3',
        },
      },
      backgroundColor: {
        primary: '#121212',
        secondary: '#181818',
      },
    },
  },
  plugins: [],
}
export default config

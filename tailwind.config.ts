import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#040405',
        graphite: '#0C0C10',
        panel: '#141418',
        elevated: '#1A1A20',
        signal: '#5CFF9E',
        'signal-dim': '#3DBF78',
        tungsten: '#FF9F5A',
        metal: '#8A92A0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

import typography from '@tailwindcss/typography';
import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [typography, daisyui],
  daisyui: {
    themes: ['lofi', 'light', 'dark', 'cupcake', 'emerald', 'corporate', 'forest', 'business', 'dracula'],
  },
};

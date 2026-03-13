/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'void-black': '#050508',
        'void-dark': '#0a0a0f',
        'soft-blue': '#9DC4FF',
        'neon-cyan': '#00D4FF',
        'neon-blue': '#4D9FFF',
      },
      fontFamily: {
        display: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Monaco', 'monospace'],
      },
    },
  },
  plugins: [],
};

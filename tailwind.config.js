/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'rgb(55 65 81)',
            a: {
              color: 'rgb(37 99 235)',
              '&:hover': {
                color: 'rgb(29 78 216)',
              },
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              backgroundColor: 'rgb(249 250 251)',
              color: 'rgb(55 65 81)',
            },
            code: {
              backgroundColor: 'rgb(249 250 251)',
              color: 'rgb(239 68 68)',
              fontWeight: '500',
              padding: '0.25rem 0.375rem',
              borderRadius: '0.25rem',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

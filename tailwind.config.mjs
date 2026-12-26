import forms from '@tailwindcss/forms';
/** @type {import('tailwindcss').Config} */
const config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            'status-active': '#34D399',
            'dark-primary': '#F5F4F0',
            'dark-on-primary': '#121211',
            'dark-primary-container': '#E0DFDA',
            'dark-surface': '#0D0E10',
            'dark-surface-low': '#141619',
            'dark-surface-high': '#1D2024',
            'dark-on-surface': '#ECEBE6',
            'dark-on-surface-variant': '#A9ACB3',
            'dark-outline': '#8B8F98',
            'dark-outline-variant': '#272A30',
            'dark-accent': '#E0B15C',
            'dark-on-accent': '#12120F'
          },
          fontFamily: {
            'display': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
            'headline': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
            'title': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
            'body': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
            'label': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
            'mono': ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace']
          },
          fontSize: {
            'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-1px', fontWeight: '700' }],
            'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '700' }],
            'display-md': ['34px', { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '700' }],
            'display-md-mobile': ['24px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '700' }],
            'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '600' }],
            'headline-md': ['22px', { lineHeight: '30px', letterSpacing: '-0.2px', fontWeight: '600' }],
            'title-lg': ['18px', { lineHeight: '26px', fontWeight: '600' }],
            'title-md': ['16px', { lineHeight: '24px', fontWeight: '600' }],
            'body-lg': ['16px', { lineHeight: '26px', fontWeight: '400' }],
            'body-md': ['14px', { lineHeight: '22px', fontWeight: '400' }],
            'body-sm': ['13px', { lineHeight: '20px', fontWeight: '400' }],
            'mono-md': ['13px', { lineHeight: '18px', letterSpacing: '0.4px', fontWeight: '500' }],
            'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.6px', fontWeight: '500' }]
          }
        }
      }
    };
config.content = [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  // Template HTML yang dibuat runtime (timeline, exhibit, modal, tray)
  // memakai banyak utility Tailwind — tanpa ini class seperti -left-[20.5px]
  // pada titik timeline tidak pernah ter-generate (issue #57).
  './src/lib/**/*.{ts,tsx}',
];
config.plugins = [forms];
export default config;

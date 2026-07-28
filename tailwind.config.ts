import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Marka renkleri - moda için pembe/coral aksan
        cream: '#FAF8F5',
        line: '#EBE7DF',
        'line-strong': '#D8D0C4',
        ink: {
          DEFAULT: '#1A1A1A',
          soft: '#3D3D3D',
          mute: '#6B6B6B',
          dim: '#999999',
        },
        coral: {
          50: '#FFF1F3',
          100: '#FFE0E5',
          200: '#FFC3CC',
          300: '#FF9AAA',
          400: '#FF6580',
          500: '#FF3D6B',
          600: '#E62457',
          700: '#C4184A',
        },
        pink: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },
    },
  },
  plugins: [],
};

export default config;

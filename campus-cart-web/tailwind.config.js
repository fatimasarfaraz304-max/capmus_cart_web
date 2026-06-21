/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cc: {
          primary: '#E65100',
          primaryLight: '#FF6D00',
          primaryDark: '#BF360C',
          primaryBg: '#FFF3E0',
          primaryBorder: '#FFCCBC',

          bg: '#FFFBF5',
          bgCard: '#FFFFFF',
          bgMuted: '#FFF8F0',

          textDark: '#4E342E',
          textBody: '#5D4037',
          textMuted: '#999999',
          textLight: '#BDBDBD',

          success: '#2E7D32',
          successBg: '#E8F5E9',
          info: '#1565C0',
          infoBg: '#E3F2FD',
          warning: '#F57F17',
          warningBg: '#FFF8E1',
          danger: '#C62828',
          dangerBg: '#FFEBEE',

          booksBg: '#FFF8E1',
          booksText: '#BF360C',
          digitalBg: '#E8F5E9',
          digitalText: '#1B5E20',
          gadgetBg: '#E3F2FD',
          gadgetText: '#0D47A1',
          clothingBg: '#F3E5F5',
          clothingText: '#6A1B9A',
          otherBg: '#FCE4EC',
          otherText: '#880E4F',

          border: '#FFE0B2',
          borderLight: '#FFF3E0',
          overlay: 'rgba(0,0,0,0.4)',
        },
      },
      borderRadius: {
        ccsm: '8px',
        ccmd: '12px',
        cclg: '16px',
        ccxl: '20px',
      },
      boxShadow: {
        ccsm: '0 1px 4px rgba(230,81,0,0.08)',
        ccmd: '0 2px 8px rgba(230,81,0,0.12)',
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
}

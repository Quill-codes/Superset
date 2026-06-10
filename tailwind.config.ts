import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#FFFFFF",
        charcoal: "#202020",
        "dark-iron": "#181818",
        ash: "#7D7D7D",
        smoke: "#F5F5F5",
        "lambo-gold": "#FFC000",
        "lambo-dark-gold": "#917300",
        "teal-action": "#1EAEDB",
        "cyan-pulse": "#29ABE2",
        "link-blue": "#3860BE"
      },
      borderRadius: {
        'micro': '2px',
        'standard': '0px',
        'comfortable': '0px',
        'card': '0px',
        'container': '0px',
        'pill': '0px', // Replaced with 0px per lambo rules
        'toggle': '20px'
      },
      fontFamily: {
        sans: ['var(--font-oswald)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'negative': '-0.42px',
        'normal': '0px',
        'positive': '0.2px',
        'wide': '0.96px',
      },
      lineHeight: {
        'display': '0.92',
        'heading': '1.13',
        'subheading': '1.19',
        'tight': '1.00',
        'body': '1.50'
      },
      fontSize: {
        'micro': '10px',
        'label': '12px',
        'caption': '14px',
        'btn-sm': '13px',
        'btn-base': '14.4px',
        'btn-lg': '16px',
        'body': '16px',
        'body-lg': '18px',
        'h4': '24px',
        'h3': '27px',
        'h2': '40px',
        'h1': '54px',
        'display-2': '80px',
        'hero': '120px'
      }
    },
  },
  plugins: [],
};

export default config;

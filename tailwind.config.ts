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
        cream: {
          DEFAULT: "#f7f4ed",
          surface: "#f7f4ed",
          border: "#eceae4",
          offwhite: "#fcfbf8",
        },
        charcoal: {
          DEFAULT: "#1c1c1c",
          100: "#1c1c1c",
          83: "rgba(28,28,28,0.83)",
          82: "rgba(28,28,28,0.82)",
          40: "rgba(28,28,28,0.4)",
          4: "rgba(28,28,28,0.04)",
          3: "rgba(28,28,28,0.03)",
        },
        muted: "#5f5f5d",
      },
      boxShadow: {
        'inset-dark': 'rgba(255,255,255,0.2) 0px 0.5px 0px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset, rgba(0,0,0,0.05) 0px 1px 2px 0px',
        'soft-focus': 'rgba(0,0,0,0.1) 0px 4px 12px',
      },
      borderRadius: {
        'micro': '4px',
        'standard': '6px',
        'comfortable': '8px',
        'card': '12px',
        'container': '16px',
        'pill': '9999px',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tighter': '-0.04em',
        'tight': '-0.02em',
        'normal': '0em',
        'wide': '0.02em',
        'hero': '-1.5px',
        'display': '-1.2px',
        'heading': '-0.9px',
      },
    },
  },
  plugins: [],
};

export default config;

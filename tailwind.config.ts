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
        obsidian: "#11100E",
        charcoal: "#1C1915",
        gold: {
          DEFAULT: "#C69B50",
          light: "#DDB874",
          dark: "#9A7536",
        },
        sandstone: "#D4B98C",
        desert: "#E6D3B2",
        bronze: "#80633D",
        warmwhite: "#F4EFE6",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        editorial: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      backgroundImage: {
        "museum-vignette":
          "radial-gradient(circle at 50% 35%, rgba(198, 155, 80, 0.08) 0%, rgba(17, 16, 14, 0.94) 75%)",
        "gold-hairline":
          "linear-gradient(90deg, transparent 0%, rgba(198, 155, 80, 0.45) 50%, transparent 100%)",
      },
      boxShadow: {
        "museum-card":
          "0 24px 60px -15px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(198, 155, 80, 0.16)",
        "gold-glow": "0 0 32px rgba(198, 155, 80, 0.22)",
      },
      letterSpacing: {
        monumental: "0.22em",
        inscription: "0.14em",
      },
    },
  },
  plugins: [],
};
export default config;

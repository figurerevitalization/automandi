import type { Config } from "tailwindcss";

// Every shade resolves to a CSS variable (see globals.css :root / [data-theme="light"])
// so the whole palette re-themes when <html data-theme> flips, with no per-component changes.
function themedScale(name: string, shades: number[]) {
  return Object.fromEntries(
    shades.map((shade) => [shade, `rgb(var(--${name}-${shade}) / <alpha-value>)`])
  );
}

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // "Modern Urban Chic: City Life" — brand = Midnight Blue / Wet Asphalt navy
        brand: themedScale("brand", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
        // accent = Alizarin red, used sparingly for calls-to-action
        accent: themedScale("accent", [50, 100, 200, 300, 400, 500, 600, 700, 800]),
        // Tailwind's own slate scale, overridden to be theme-aware too
        slate: themedScale("slate", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
        // neutral surfaces/text pulled from the same palette (Clouds / Concrete)
        surface: {
          DEFAULT: "#ecf0f1",
          muted: "#95a5a6",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 12px -2px rgba(0, 0, 0, 0.12), 0 2px 4px -1px rgba(0, 0, 0, 0.08)",
        cardHover: "0 12px 24px -4px rgba(0, 0, 0, 0.18), 0 4px 8px -2px rgba(0, 0, 0, 0.12)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;

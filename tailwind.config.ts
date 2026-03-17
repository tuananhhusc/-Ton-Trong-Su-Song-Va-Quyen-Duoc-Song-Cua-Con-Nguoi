import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

type ThemeResolver = (path: string) => string;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAFAF9",
        charcoal: "#1F2937",
        violet: {
          DEFAULT: "#4B2E83",
          deep: "#3A2268",
          light: "#EDE8F8",
        },
        gold: {
          DEFAULT: "#B08D57",
          soft: "#E8DFC8",
          deep: "#8A6A3D",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "serif"],
      },
      boxShadow: {
        editorial: "0 12px 40px -24px rgba(31, 41, 55, 0.5)",
      },
      borderRadius: {
        editorial: "1rem",
      },
      typography: ({ theme }: { theme: ThemeResolver }) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.charcoal"),
            "--tw-prose-headings": theme("colors.violet.deep"),
            "--tw-prose-links": theme("colors.violet.DEFAULT"),
            "--tw-prose-bold": theme("colors.charcoal"),
            "--tw-prose-counters": theme("colors.violet.deep"),
            "--tw-prose-bullets": theme("colors.gold.deep"),
            "--tw-prose-hr": theme("colors.gold.soft"),
            "--tw-prose-quotes": theme("colors.violet.deep"),
            "--tw-prose-quote-borders": theme("colors.violet.DEFAULT"),
            "--tw-prose-captions": theme("colors.charcoal"),
            "--tw-prose-code": theme("colors.violet.deep"),
            "--tw-prose-pre-code": theme("colors.charcoal"),
            "--tw-prose-pre-bg": theme("colors.violet.light"),
            "--tw-prose-th-borders": theme("colors.gold.soft"),
            "--tw-prose-td-borders": theme("colors.gold.soft"),
            maxWidth: "75ch",
            color: theme("colors.charcoal"),
            lineHeight: "1.8",
            fontSize: "1.125rem",
            h1: {
              fontFamily: "var(--font-heading), serif",
              letterSpacing: "-0.01em",
            },
            "h2, h3, h4": {
              fontFamily: "var(--font-heading), serif",
            },
            a: {
              textDecoration: "none",
              borderBottom: `1px solid ${theme("colors.gold.DEFAULT")}`,
              transition: "color 180ms ease, border-color 180ms ease",
            },
            "a:hover": {
              color: theme("colors.gold.deep"),
              borderBottomColor: theme("colors.gold.deep"),
            },
            blockquote: {
              fontFamily: "var(--font-heading), serif",
              fontStyle: "italic",
              fontSize: "1.15em",
              backgroundColor: theme("colors.violet.light"),
              borderInlineStartWidth: "5px",
              borderInlineStartColor: theme("colors.violet.DEFAULT"),
              borderRadius: "0.5rem",
              padding: "1rem 1.25rem",
            },
            table: {
              width: "100%",
              fontSize: "0.95em",
            },
            "thead th": {
              backgroundColor: theme("colors.violet.light"),
              color: theme("colors.violet.deep"),
              fontWeight: "700",
            },
            "tbody tr:nth-child(even)": {
              backgroundColor: theme("colors.gold.soft"),
            },
            sup: {
              color: theme("colors.violet.DEFAULT"),
              fontWeight: "700",
            },
            "ol.reference-list > li": {
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;

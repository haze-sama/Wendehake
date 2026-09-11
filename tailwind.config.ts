import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#07060d",
        void: "#0c0a17",
        "deep-indigo": "#1c1740",
        "royal-violet": "#5b21b6",
        "electric-blue": "#4f46e5",
        "neo-cyan": "#22d3ee",
        "champagne-gold": "#d4af7a",
        mist: "#c7c9e0",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "aurora-gradient":
          "linear-gradient(135deg, #07060d 0%, #1c1740 45%, #5b21b6 100%)",
        "glass-shine":
          "linear-gradient(120deg, transparent, rgba(255,255,255,0.14), transparent)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(91,33,182,0.35), transparent 60%)",
      },
      boxShadow: {
        "glow-blue": "0 0 24px rgba(79,70,229,0.45), 0 0 70px rgba(79,70,229,0.2)",
        "glow-cyan": "0 0 24px rgba(34,211,238,0.45), 0 0 70px rgba(34,211,238,0.18)",
        "glow-gold": "0 0 24px rgba(212,175,122,0.45), 0 0 70px rgba(212,175,122,0.18)",
        "inner-glass":
          "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(0,0,0,0.25)",
      },
      borderColor: {
        "glow-border": "rgba(255,255,255,0.18)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fogDrift: {
          "0%": { transform: "translateX(-4%) translateY(0)" },
          "100%": { transform: "translateX(4%) translateY(-2%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        fog: "fogDrift 20s ease-in-out infinite alternate",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

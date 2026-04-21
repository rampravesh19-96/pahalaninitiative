import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        midnight: "#07101d",
        obsidian: "#050914",
        ivory: "#fbf6ec",
        porcelain: "#f8faf7",
        champagne: "#ead49a",
        gold: "#b98a35",
        graphite: "#28313f",
        mist: "#f3f5f1",
        oxblood: "#762836",
        laurel: "#40584d"
      },
      boxShadow: {
        luxury: "0 28px 90px rgba(7, 16, 29, 0.17)",
        "soft-luxury": "0 18px 55px rgba(7, 16, 29, 0.10)",
        gold: "0 18px 60px rgba(185, 138, 53, 0.24)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      backgroundImage: {
        "premium-radial": "radial-gradient(circle at 18% 14%, rgba(234,212,154,0.22), transparent 30%), radial-gradient(circle at 82% 8%, rgba(118,40,54,0.20), transparent 28%), linear-gradient(135deg, #050914 0%, #07101d 46%, #142018 100%)",
        "paper-luxury": "linear-gradient(180deg, #fbf6ec 0%, #f8faf7 55%, #ffffff 100%)",
        "soft-gold": "linear-gradient(135deg, rgba(234,212,154,0.28), rgba(255,255,255,0.78))"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "slow-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        "slow-float": "slow-float 7s ease-in-out infinite",
        marquee: "marquee 34s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Impilo luminous brand palette — health-green anchored, lifted and fresh.
        pine: {
          DEFAULT: "#0A2A20", // deep-pine ink
          700: "#0E5C43",
          900: "#08201A",
        },
        mint: {
          DEFAULT: "#F4FAF7", // near-white green-biased ground
          100: "#E9F4EE",
        },
        aqua: "#2DD4BF", // teal backlight bloom
        spark: "#F5B301", // restrained amber spark
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI Variable Display",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10,42,32,.04), 0 12px 30px -12px rgba(6,95,70,.22)",
        lift: "0 2px 4px rgba(10,42,32,.05), 0 30px 60px -22px rgba(6,95,70,.35)",
      },
      borderRadius: {
        "4xl": "28px",
      },
    },
  },
  plugins: [],
}

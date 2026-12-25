/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css"
  ],
  theme: {
    extend: {
      colors: {
        // ── Foundation (~80% of UI) ──
        bg: '#071229',              // vault-ink — deep background
        'vault-ink': '#071229',
        surface: '#0C1B3A',         // graphite-navy — primary surface
        'graphite-navy': '#0C1B3A',
        'surface-high': '#15294F',  // slate-steel — elevated surface
        'slate-steel': '#15294F',
        border: '#2B3F63',          // bronze-hairline — borders & separators
        'bronze-hairline': '#2B3F63',

        // ── Gold system (~15% — prefer the gradient, flat refined-gold only for tiny marks) ──
        champagne: '#B5C4DA',       // active edges, key metrics, hover, hero reflections
        'refined-gold': '#6896DC',  // logo, primary icons, section markers, key headlines
        'antique-bronze': '#2056A7',// shadows, gradient depth transitions
        accent: '#6896DC',          // flat gold fallback = refined-gold
        'accent-soft': 'rgba(104,150,220,0.13)',

        // ── Text (never pure white) ──
        'text-primary': '#E8EDF4',  // warm ivory
        'text-secondary': '#A7AAB0',// stone
        'text-muted': '#7A7F88',    // muted slate — metadata

        // ── Accents (strict, minimal usage) ──
        'accent-teal': '#3E96B3',   // MAX ONE per viewport: ROI / compliance / AI metric
        'accent-cool': '#3E96B3',   // legacy alias → teal
        'accent-sage': '#6FA877',   // success states
        'accent-copper': '#6192DA', // ROI / financial / board-level callouts

        // ── Helix material (now gold) ──
        'helix-glow': '#6896DC',
      },
      fontFamily: {
        fraunces: ['var(--font-fraunces)', 'serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    }
  },
  plugins: []
};

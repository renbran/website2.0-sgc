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
        bg: '#1953A0',              // vault-ink — deep background
        'vault-ink': '#1953A0',
        surface: '#123F80',         // graphite-navy — primary surface
        'graphite-navy': '#123F80',
        'surface-high': '#0F306A',  // slate-steel — elevated surface
        'slate-steel': '#0F306A',
        border: '#5C86C2',          // bronze-hairline — borders & separators
        'bronze-hairline': '#5C86C2',

        // ── Gold system (~15% — prefer the gradient, flat refined-gold only for tiny marks) ──
        champagne: '#B5C4DA',       // active edges, key metrics, hover, hero reflections
        'refined-gold': '#6896DC',  // logo, primary icons, section markers, key headlines
        'antique-bronze': '#2056A7',// shadows, gradient depth transitions
        accent: '#6896DC',          // flat gold fallback = refined-gold
        'accent-soft': 'rgba(104,150,220,0.13)',

        // ── Text (never pure white) ──
        'text-primary': '#E8EDF4',  // warm ivory
        'text-secondary': 'var(--text-secondary)',// stone
        'text-muted': 'var(--text-muted)',    // muted slate — metadata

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

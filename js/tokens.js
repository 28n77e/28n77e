// Shared design tokens & primitives for the 28N 77E — The Higher Education Consultants site

window.THE_TOKENS = {
  INK: '#0F1E3D',
  INK_DEEP: '#0A1530',
  INK_SOFT: '#1C2B4E',
  PAPER: '#F5EFE4',
  PAPER_WARM: '#EDE4D1',
  PAPER_DEEP: '#E3D9C3',
  GOLD: '#B8935A',
  GOLD_DEEP: '#8F6F3F',
  OXBLOOD: '#6B2B2B',
  RULE: 'rgba(15,30,61,0.12)',
  RULE_DARK: 'rgba(245,239,228,0.15)',
  SERIF: '"Fraunces", "Times New Roman", Georgia, serif',
  SANS: '"Inter", "Helvetica Neue", system-ui, sans-serif',
  MONO: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};

// Primary nav — shared by SiteNav and Footer across every page.
// `live: false` pages stay fully built (see js/pages/) but are hidden from
// nav/footer and show a "coming soon" placeholder until flipped to true.
window.NAV_SECTIONS = [
  { key: 'home', href: 'index.html', label: 'Home', live: true },
  { key: 'about', href: 'about.html', label: 'About', live: true },
  { key: 'approach', href: 'approach.html', label: 'Approach', live: true },
  { key: 'outcomes', href: 'outcomes.html', label: 'Outcomes', live: true },
  { key: 'journal', href: 'journal.html', label: 'Journal', live: false },
  { key: 'faq', href: 'faq.html', label: 'FAQ', live: true },
  { key: 'testimonials', href: 'testimonials.html', label: 'Testimonials', live: true },
];

// The seal lockup — always rendered the same way across the site
window.TheDot = function TheDot({ color, scale = 1, showTag = true, tagColor, nameSize, tagSize }) {
  const T = window.THE_TOKENS;
  const ink = color || T.INK;
  const tag = tagColor || ink;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 * scale, lineHeight: 1 }}>
      <img src="assets/logo.png" alt="28N 77E seal" style={{ height: 96 * scale, width: 96 * scale, display: 'block', flexShrink: 0 }} />
      <div style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: nameSize || 22 * scale, fontWeight: 600, letterSpacing: '0.01em', color: ink, lineHeight: 1, whiteSpace: 'nowrap' }}>
        28N 77E
      </div>
      {showTag && (
        <div style={{ marginLeft: 2 * scale, display: 'flex', alignItems: 'center', gap: 10 * scale }}>
          <div style={{ fontFamily: T.SERIF, fontSize: 16 * scale, color: tag, lineHeight: 1 }}>—</div>
          <div style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: tagSize || 24 * scale, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: tag, lineHeight: 1, whiteSpace: 'nowrap' }}>
            The Higher Education Consultants
          </div>
        </div>
      )}
    </div>
  );
};

// Small type helpers — used throughout
window.Eyebrow = function Eyebrow({ children, color, align = 'left' }) {
  const T = window.THE_TOKENS;
  return (
    <div style={{
      fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.26em', textTransform: 'uppercase',
      color: color || T.INK, opacity: 0.6, textAlign: align,
    }}>{children}</div>
  );
};

// Placeholder for pages not yet public — swapped in by js/pages/*.js while
// `live: false` in NAV_SECTIONS above; the real page component keeps living
// in content-sections.js / journal-faq-begin.js untouched.
window.ComingSoon = function ComingSoon({ label }) {
  const T = window.THE_TOKENS;
  return (
    <section style={{
      background: T.PAPER, color: T.INK, minHeight: '80vh',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '220px 72px 160px',
    }}>
      <window.Eyebrow>§ · {label}</window.Eyebrow>
      <h1 style={{ fontFamily: T.SERIF, fontSize: 64, fontWeight: 300, letterSpacing: '-0.03em', margin: '28px 0 20px' }}>
        Under <span style={{ fontStyle: 'italic', color: T.GOLD }}>construction</span><span style={{ color: T.GOLD }}>.</span>
      </h1>
      <div style={{ fontFamily: T.SERIF, fontSize: 18, fontStyle: 'italic', opacity: 0.75, maxWidth: 460, lineHeight: 1.6 }}>
        This page is being prepared and will be published shortly. In the meantime, write to us — we read every letter personally.
      </div>
      <a href="contact.html" style={{
        marginTop: 40, fontFamily: T.SANS, fontSize: 12, fontWeight: 600, letterSpacing: '0.18em',
        textTransform: 'uppercase', textDecoration: 'none', color: T.PAPER, background: T.INK,
        padding: '18px 32px', display: 'inline-block',
      }}>
        Get Started! &nbsp;→
      </a>
    </section>
  );
};

window.HRule = function HRule({ color, dashed = false, style = {} }) {
  const T = window.THE_TOKENS;
  return (
    <div style={{
      height: 1,
      background: dashed ? 'transparent' : (color || T.RULE),
      borderTop: dashed ? `1px dashed ${color || T.RULE}` : 'none',
      ...style,
    }} />
  );
};

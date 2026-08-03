// Homepage closing CTA — the full intake form lives on contact.html now

window.HomeCTA = function HomeCTA() {
  const T = window.THE_TOKENS;
  return (
    <section style={{ background: T.INK, color: T.PAPER, padding: '160px 72px', textAlign: 'center' }}>
      <window.Eyebrow color={T.PAPER}>§ · Begin</window.Eyebrow>
      <h2 style={{ fontFamily: T.SERIF, fontSize: 72, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '28px 0 24px' }}>
        Ready to <span style={{ fontStyle: 'italic' }}>get started</span><span style={{ fontStyle: 'italic', color: T.GOLD }}>?</span>
      </h2>
      <div style={{ fontFamily: T.SERIF, fontSize: 18, fontStyle: 'italic', opacity: 0.82, maxWidth: 480, margin: '0 auto', lineHeight: 1.6 }}>
        We process every enquiry within two working days. If you think we're the right practice for you, click below to begin.
      </div>
      <a href="contact.html" style={{
        display: 'inline-block', marginTop: 48, fontFamily: T.SANS, fontSize: 12, fontWeight: 600,
        letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none',
        color: T.INK, background: T.GOLD, padding: '18px 36px',
      }}>
        Get Started! &nbsp;→
      </a>
    </section>
  );
};

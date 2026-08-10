// Testimonials — full-length written testimonials

(function() {
  const T = window.THE_TOKENS;

  window.Testimonials = function Testimonials() {
    const testimonials = [
      {
        name: 'A.S.',
        detail: '2026',
        body: `Archana Ma'am is one of the best counselors I have ever met! She meticulously guided me through the process of applying to universities abroad, while simultaneously helping me improve my essay writing skills. Her strategy is simple yet extremely effective. To begin with, I wrote essays on the required prompts without any word limit considerations. Then, she used to spend hours working with me, editing those essays, rephrasing and shortening sentences, all while retaining the original idea and my voice. Each of my college essays had about 6-7 versions after which we finally submitted them. Rather than just enhancing these essays herself, she helped me learn, think and write better. Writing college essays began as an obligation, but the methods she taught me are some that I still use while doing any kind of writing. Moreover, Archana ma'am's dedication is beyond words. She was always there for me, accommodating my schedule and working hard with me. She advised and guided us perfectly with all our doubts, helping us start the essay process early so that we could work on it with ease. Being not just a counselor but also a mentor, Archana Ma'am helped me and my parents navigate this new and unfamiliar process. She helped me get over my doubts and believe in myself. Since I was applying for a very competitive major – computer science, Archana Ma'am helped me write essays and present my profile in a way that stood out. I have gotten into my dream university today for CS major, and a huge part of the credit goes to her.`,
      },
      {
        name: 'Parent of S.K.',
        detail: '2025',
        body: `I want to express my heartfelt gratitude for the incredible support and assistance you have provided to S.K. regarding his US and UK Undergrad admissions. I would also like to highlight an instance from Oct'24 when you were dealing with a family emergency. Despite this, you made yourself available to S.K. and his classmates, guided them multiple times, ensuring that they met their Early Action deadlines. We are immensely grateful for your exceptional guidance and dedication, which have been instrumental in S.K.'s successful admissions to Colorado College, Case Western Reserve University, Fordham University, Queen Mary University, King's College London, Durham University, and Manchester University. I also want to extend my heartfelt thanks for the genuine care and support in nurturing S.K.`,
      },
    ];

    return (
      <section id="testimonials" style={{ background: T.PAPER, padding: '140px 72px', color: T.INK }}>
        <div style={{ maxWidth: 640, marginBottom: 64 }}>
          <window.Eyebrow>§ · Testimonials</window.Eyebrow>
          <h2 style={{ fontFamily: T.SERIF, fontSize: 72, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.02, margin: '28px 0 0' }}>
            In their<br /><span style={{ fontStyle: 'italic' }}>own</span> words<span style={{ color: T.GOLD }}>.</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ borderTop: `1px solid ${T.RULE}`, paddingTop: 40 }}>
              <div style={{
                fontFamily: T.SERIF, fontSize: 18, fontStyle: 'italic', lineHeight: 1.7, opacity: 0.85,
                maxWidth: 760, borderLeft: `2px solid ${T.GOLD}`, paddingLeft: 28,
              }}>
                {t.body}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, marginTop: 28, paddingLeft: 30,
                fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', opacity: 0.6,
              }}>
                {t.name} &nbsp;·&nbsp; {t.detail}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

})();

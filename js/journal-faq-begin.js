// Journal, FAQ, Testimonial, Begin (intake form)

(function() {
  const T = window.THE_TOKENS;

  // ─────────────── PULL QUOTE ───────────────
  window.PullQuote = function PullQuote() {
    return (
      <section style={{ background: T.OXBLOOD, color: T.PAPER, padding: '140px 72px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: 40, left: 72, fontFamily: T.SERIF, fontSize: 240, color: T.GOLD, opacity: 0.25, lineHeight: 0.8, fontStyle: 'italic' }}>“</div>
        <div aria-hidden="true" style={{ position: 'absolute', bottom: 40, right: 72, fontFamily: T.SERIF, fontSize: 240, color: T.GOLD, opacity: 0.25, lineHeight: 0.8, fontStyle: 'italic' }}>”</div>
        <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: T.GOLD, marginBottom: 32, position: 'relative' }}>
          ✦ &nbsp; A note from the shelf &nbsp; ✦
        </div>
        <div style={{ fontFamily: T.SERIF, fontSize: 52, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-0.03em', lineHeight: 1.2, maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          &ldquo;Rather than just enhancing the essays themselves,<br />
          they helped me <span style={{ color: T.GOLD, fontStyle: 'normal' }}>learn, think, and write better</span>.&rdquo;
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 48, position: 'relative' }}>
          <div style={{ width: 40, height: 1, background: T.GOLD }} />
          <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase' }}>
            A·S &nbsp;·&nbsp; UIUC '30 &nbsp;·&nbsp; Computer Science - STARS Research Program
          </div>
          <div style={{ width: 40, height: 1, background: T.GOLD }} />
        </div>
      </section>
    );
  };

  // ─────────────── JOURNAL ───────────────
  window.Journal = function Journal() {
    const [hover, setHover] = React.useState(null);
    const entries = [
      { n: '№ 014', date: 'Mar 2026', title: 'On the essay that does not try to charm', read: '8 min', tag: 'Essays' },
      { n: '№ 013', date: 'Feb 2026', title: 'What a Yale reader actually sees in a transcript', read: '12 min', tag: 'Applications' },
      { n: '№ 012', date: 'Jan 2026', title: 'A defence of the uninteresting extracurricular', read: '6 min', tag: 'Portfolio' },
      { n: '№ 011', date: 'Dec 2025', title: 'Waitlists, and what to do in March', read: '5 min', tag: 'Decisions' },
      { n: '№ 010', date: 'Nov 2025', title: 'The slow approach to Oxbridge interviews', read: '10 min', tag: 'Interviews' },
    ];
    return (
      <section id="journal" style={{ background: T.PAPER, padding: '140px 72px', color: T.INK }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <div>
            <window.Eyebrow>§05 · Journal</window.Eyebrow>
            <h2 style={{ fontFamily: T.SERIF, fontSize: 72, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.02, margin: '28px 0 0' }}>
              Essays, <span style={{ fontStyle: 'italic' }}>in public</span><span style={{ color: T.GOLD }}>.</span>
            </h2>
          </div>
          <a href="#" onClick={e => e.preventDefault()} style={{ fontFamily: T.SANS, fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.INK, textDecoration: 'none', borderBottom: `1px solid ${T.GOLD}`, paddingBottom: 4 }}>
            All entries &nbsp;→
          </a>
        </div>
        <div style={{ borderTop: `1.5px solid ${T.INK}` }}>
          {entries.map((e, i) => (
            <a key={i} href="#" onClick={ev => ev.preventDefault()}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{
                display: 'grid', gridTemplateColumns: '120px 160px 1fr 160px 60px',
                padding: '34px 24px 34px 0',
                borderBottom: `1px solid ${T.RULE}`,
                textDecoration: 'none', color: T.INK, alignItems: 'baseline',
                background: hover === i ? T.PAPER_WARM : 'transparent',
                paddingLeft: hover === i ? 24 : 0, transition: 'all .18s',
              }}>
              <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.18em', opacity: 0.55 }}>{e.n}</div>
              <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.55 }}>{e.date}</div>
              <div style={{ fontFamily: T.SERIF, fontSize: 28, fontWeight: 400, letterSpacing: '-0.01em', fontStyle: hover === i ? 'italic' : 'normal', transition: 'font-style .18s' }}>
                {e.title}
              </div>
              <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.OXBLOOD }}>· {e.tag}</div>
              <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.18em', opacity: 0.55, textAlign: 'right' }}>{e.read}</div>
            </a>
          ))}
        </div>
      </section>
    );
  };

  // ─────────────── FAQ — accordion ───────────────
  window.FAQ = function FAQ() {
    const [open, setOpen] = React.useState(0);
    const qs = [
      { q: 'When should we begin?', a: 'For undergraduate candidates, ideally anywhere between thirty six to eighteen months before the first application deadline — starting with Grade 9 to build the best possible profile. Later is possible but narrows the Portfolio stage. For Transfer and Graduate candidates we take on with nine months of runway.' },
      { q: 'How many students do you accept each year?', a: 'A small number that we can personally and meticulously focus on throughout the application cycle across all tracks. Personal connect capacity is the constraint, not revenue.' },
      { q: 'Do you guarantee admission?', a: 'No, and we are wary of anyone who does. Admissions is a journey — not a formula. What we guarantee is the quality of preparation: a much stronger application than the student would have produced alone.' },
      { q: 'Do you work with students outside India?', a: 'Yes. Our meetings are either offline or online depending on the student location and time zone differences.' },
      { q: 'What are your fees?', a: 'Engagement scales with the admit track, number of applications, furthered by personal requirements. We offer a limited number of pro bono/reduced fee structure seats for genuinely demonstrated needs.' },
      { q: 'Can I speak to past candidates?', a: 'After the enrollment, yes, wherever possible.' },
    ];
    return (
      <section id="faq" style={{ background: T.PAPER_WARM, padding: '140px 72px', color: T.INK }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 100, alignItems: 'flex-start' }}>
          <div style={{ position: 'sticky', top: 120 }}>
            <window.Eyebrow>§06 · Questions</window.Eyebrow>
            <h2 style={{ fontFamily: T.SERIF, fontSize: 72, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.02, margin: '28px 0 24px' }}>
              Six that come up<br /><span style={{ fontStyle: 'italic' }}>often</span><span style={{ color: T.GOLD }}>.</span>
            </h2>
            <div style={{ fontFamily: T.SERIF, fontSize: 17, fontStyle: 'italic', opacity: 0.75, lineHeight: 1.55, maxWidth: 360 }}>
              If yours isn't here, write — we read everything that arrives in the email pouch.
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${T.RULE}` }}>
            {qs.map((item, i) => (
              <div key={i} style={{ borderBottom: `1px solid ${T.RULE}` }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} style={{
                  width: '100%', padding: '28px 0', background: 'transparent', border: 'none',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24,
                  cursor: 'pointer', textAlign: 'left',
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, flex: 1 }}>
                    <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.2em', opacity: 0.5, minWidth: 32 }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{ fontFamily: T.SERIF, fontSize: 26, fontWeight: 400, letterSpacing: '-0.01em', color: T.INK }}>
                      {item.q}
                    </div>
                  </div>
                  <div style={{ fontFamily: T.SERIF, fontSize: 28, fontWeight: 300, color: T.GOLD, transition: 'transform .2s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</div>
                </button>
                <div style={{
                  maxHeight: open === i ? 400 : 0, overflow: 'hidden',
                  transition: 'max-height .35s cubic-bezier(.2,.7,.3,1)',
                }}>
                  <div style={{ padding: '0 0 28px 56px', fontFamily: T.SERIF, fontSize: 17, fontStyle: 'italic', lineHeight: 1.65, opacity: 0.8, maxWidth: 620 }}>
                    {item.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // ─────────────── BEGIN — multi-step intake form ───────────────
  window.Begin = function Begin() {
    const [step, setStep] = React.useState(0);
    const [data, setData] = React.useState({
      firstName: '', lastName: '', email: '', phone: '',
      track: '', year: '', currentSchool: '', curriculum: '', curriculumOther: '', curriculumState: '', schools: [''], gpa: '', test: '',
      background: '', extracurriculars: '', whyUniversities: '', aboutYou: '',
      botcheck: false,
    });
    const [submitted, setSubmitted] = React.useState(false);
    const [errors, setErrors] = React.useState({});

    const steps = ['Introduction', 'Candidate', 'Ambition', 'Send'];
    const tracks = ['Undergraduate', 'Transfer', 'Graduate'];

    const set = (k, v) => setData(d => ({ ...d, [k]: v }));
    const setSchool = (i, v) => setData(d => ({ ...d, schools: d.schools.map((s, idx) => idx === i ? v : s) }));
    const addSchool = () => setData(d => d.schools.length >= 5 ? d : { ...d, schools: [...d.schools, ''] });
    const removeSchool = i => setData(d => d.schools.length <= 1 ? d : { ...d, schools: d.schools.filter((_, idx) => idx !== i) });

    const validate = () => {
      const e = {};
      if (step === 0) {
        if (!data.firstName) e.firstName = 'Required';
        if (!data.lastName) e.lastName = 'Required';
        if (!data.email) e.email = 'Required';
        else if (!/\S+@\S+\.\S+/.test(data.email)) e.email = 'Check the address';
        if (!data.phone) e.phone = 'Required';
      }
      if (step === 1) {
        if (!data.track) e.track = 'Pick one';
        if (!data.currentSchool) e.currentSchool = 'Required';
        if (!data.curriculum) e.curriculum = 'Pick one';
        else if (data.curriculum === 'Other' && !data.curriculumOther) e.curriculumOther = 'Tell us which';
        else if (data.curriculum === 'State Board' && !data.curriculumState) e.curriculumState = 'Tell us which state';
        if (!data.year) e.year = 'Required';
        if (!data.gpa) e.gpa = 'Required';
      }
      if (step === 2) {
        if (!data.schools.some(s => s.trim())) e.schools = 'Write at least one';
        if (!data.extracurriculars) e.extracurriculars = 'A sentence or two is enough';
        if (!data.whyUniversities) e.whyUniversities = 'A sentence or two is enough';
      }
      setErrors(e);
      return Object.keys(e).length === 0;
    };

    const [sending, setSending] = React.useState(false);
    const [sendError, setSendError] = React.useState(false);

    const next = () => { if (validate()) setStep(s => s + 1); };
    const back = () => setStep(s => Math.max(0, s - 1));

    const send = () => {
      if (!validate()) return;
      setSending(true);
      setSendError(false);

      const curriculumLabel = data.curriculum === 'Other' ? `Other — ${data.curriculumOther}`
        : data.curriculum === 'State Board' ? `State Board — ${data.curriculumState}`
        : data.curriculum;

      // Web3Forms access keys are meant to be public: enquiries only go to the
      // address the key was registered with.
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'cb2a1a51-da6a-4235-aca8-24da33472350',
          subject: `New enquiry — ${data.firstName} ${data.lastName}`,
          from_name: '28N 77E website',
          // Honeypot — only present if a bot ticked the hidden checkbox
          ...(data.botcheck && { botcheck: true }),
          'First Name': data.firstName,
          'Last Name': data.lastName,
          email: data.email, // lowercase so replies go to the applicant
          'Phone': data.phone,
          'Track': data.track,
          'Current School': data.currentSchool,
          'Curriculum': curriculumLabel,
          'Current Year / Class': data.year,
          'School Scores': data.gpa,
          'Standardised Tests': data.test || '—',
          'Top Universities of Choice': data.schools.filter(s => s.trim()).join(' · '),
          'Extracurriculars': data.extracurriculars,
          'Why These Universities?': data.whyUniversities,
          'Anything Else?': data.aboutYou || '—',
        }),
      })
        .then(res => res.json())
        .then(res => {
          setSending(false);
          if (res && (res.success === true || res.success === 'true')) {
            setSubmitted(true);
          } else {
            setSendError(true);
          }
        })
        .catch(() => {
          setSending(false);
          setSendError(true);
        });
    };

    if (submitted) {
      return (
        <section id="begin" style={{ background: T.INK, color: T.PAPER, padding: '180px 72px', textAlign: 'center' }}>
          <div style={{ fontFamily: T.SERIF, fontSize: 96, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Received<span style={{ color: T.GOLD }}>.</span>
          </div>
          <div style={{ fontFamily: T.SERIF, fontSize: 22, fontStyle: 'italic', opacity: 0.85, maxWidth: 560, margin: '40px auto 0', lineHeight: 1.6 }}>
            Thanks, {data.firstName}. We'll assess your submission and get back to you shortly.
          </div>
          <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', marginTop: 48, opacity: 0.55 }}>
            Reference · {Date.now().toString(36).toUpperCase().slice(-6)}
          </div>
        </section>
      );
    }

    return (
      <section id="begin" style={{ background: T.INK, color: T.PAPER, padding: '140px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 100, alignItems: 'flex-start' }}>
          <div style={{ position: 'sticky', top: 120 }}>
            <window.Eyebrow color={T.PAPER}>§07 · Begin</window.Eyebrow>
            <h2 style={{ fontFamily: T.SERIF, fontSize: 72, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.02, margin: '28px 0 32px' }}>
              Ready to <span style={{ fontStyle: 'italic' }}>get started</span><span style={{ fontStyle: 'italic', color: T.GOLD }}>?</span>
            </h2>
            <div style={{ fontFamily: T.SERIF, fontSize: 17, fontStyle: 'italic', opacity: 0.8, lineHeight: 1.6, maxWidth: 380 }}>
              We process every enquiry within two working days.
            </div>
            {/* Stepper */}
            <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {steps.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: step === i ? 1 : 0.45 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: step > i ? T.GOLD : 'transparent',
                    border: `1px solid ${step >= i ? T.GOLD : T.PAPER}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: T.MONO, fontSize: 10, color: step > i ? T.INK : T.PAPER,
                  }}>{step > i ? '✓' : i + 1}</div>
                  <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{s}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderLeft: `1px solid ${T.RULE_DARK}`, paddingLeft: 60 }}>
            {/* STEP 0 — introduction */}
            {step === 0 && (
              <Fieldset title="First, the basics." sub="Name, and how we should write back to you.">
                <Grid2>
                  <Field label="First Name" err={errors.firstName}>
                    <Input value={data.firstName} onChange={v => set('firstName', v)} />
                  </Field>
                  <Field label="Last Name" err={errors.lastName}>
                    <Input value={data.lastName} onChange={v => set('lastName', v)} />
                  </Field>
                </Grid2>
                <Field label="Email" err={errors.email}>
                  <Input type="email" value={data.email} onChange={v => set('email', v)} />
                </Field>
                <Field label="Phone" err={errors.phone}>
                  <Input value={data.phone} onChange={v => set('phone', v)} placeholder="+91 98 210 00 000" />
                </Field>
              </Fieldset>
            )}
            {/* STEP 1 — candidate */}
            {step === 1 && (
              <Fieldset title="Tell us about you." sub="Which track, and where you are in the calendar.">
                <Field label="Track" err={errors.track}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {tracks.map(tr => (
                      <button key={tr} type="button" onClick={() => set('track', tr)} style={{
                        fontFamily: T.SANS, fontSize: 12, letterSpacing: '0.08em',
                        padding: '12px 16px', border: `1px solid ${data.track === tr ? T.GOLD : 'rgba(245,239,228,0.3)'}`,
                        background: data.track === tr ? 'rgba(184,147,90,0.15)' : 'transparent',
                        color: T.PAPER, cursor: 'pointer',
                      }}>{tr}</button>
                    ))}
                  </div>
                </Field>
                <Field label="Current School" err={errors.currentSchool}>
                  <Input value={data.currentSchool} onChange={v => set('currentSchool', v)} placeholder="e.g. Delhi Public School, R.K. Puram" />
                </Field>
                <Field label="Curriculum" err={errors.curriculum}>
                  <Select value={data.curriculum} onChange={v => set('curriculum', v)} options={['IB', 'CBSE', 'ICSE', 'State Board', 'Other']} placeholder="Select…" />
                  {data.curriculum === 'Other' && (
                    <div style={{ marginTop: 16 }}>
                      <Input value={data.curriculumOther} onChange={v => set('curriculumOther', v)} placeholder="Tell us which curriculum" />
                      {errors.curriculumOther && <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.1em', color: T.GOLD, marginTop: 8 }}>· {errors.curriculumOther}</div>}
                    </div>
                  )}
                  {data.curriculum === 'State Board' && (
                    <div style={{ marginTop: 16 }}>
                      <Input value={data.curriculumState} onChange={v => set('curriculumState', v)} placeholder="Tell us which state" />
                      {errors.curriculumState && <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.1em', color: T.GOLD, marginTop: 8 }}>· {errors.curriculumState}</div>}
                    </div>
                  )}
                </Field>
                <Grid2>
                  <Field label="Current Year / Class" err={errors.year}>
                    <Input value={data.year} onChange={v => set('year', v)} placeholder="e.g. Year 11, or MBA ’28" />
                  </Field>
                  <Field label="School Scores" err={errors.gpa} hint="GPA, percentage, or your latest term/year-end result.">
                    <Input value={data.gpa} onChange={v => set('gpa', v)} placeholder="e.g. 3.9 / 4.0, 92%, or Grade 11 finals: 94% overall" />
                  </Field>
                </Grid2>
                <Field label="Standardised tests so far · optional">
                  <Input value={data.test} onChange={v => set('test', v)} placeholder="SAT 1520 · ACT 34 · GRE 335 · GMAT 740" />
                </Field>
              </Fieldset>
            )}
            {/* STEP 2 — ambition */}
            {step === 2 && (
              <Fieldset title="What are you reaching for?" sub="Shortlisted institutions, and a short note on why.">
                <Field label="Top Universities of Choice" err={errors.schools} hint="Up to 5, in order of preference. At least one is required.">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {data.schools.map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
                        <div style={{ flex: 1 }}>
                          <Input value={s} onChange={v => setSchool(i, v)} placeholder={`University ${i + 1}`} />
                        </div>
                        {data.schools.length > 1 && (
                          <button type="button" onClick={() => removeSchool(i)} aria-label={`Remove University ${i + 1}`} style={{
                            fontFamily: T.MONO, fontSize: 16, lineHeight: 1, background: 'transparent',
                            border: `1px solid rgba(245,239,228,0.3)`, color: T.PAPER, opacity: 0.7,
                            width: 38, height: 38, cursor: 'pointer', flexShrink: 0,
                          }}>×</button>
                        )}
                      </div>
                    ))}
                    {data.schools.length < 5 && (
                      <button type="button" onClick={addSchool} style={{
                        alignSelf: 'flex-start', fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                        background: 'transparent', border: `1px solid rgba(245,239,228,0.3)`, color: T.PAPER,
                        padding: '10px 16px', cursor: 'pointer', marginTop: 4,
                      }}>+ &nbsp;Add another</button>
                    )}
                  </div>
                </Field>
                <Field label="Extracurriculars" err={errors.extracurriculars} hint="A quick snapshot of what you do outside the classroom.">
                  <Textarea value={data.extracurriculars} onChange={v => set('extracurriculars', v)} rows={4} />
                </Field>
                <Field label="Why These Universities?" err={errors.whyUniversities} hint="What draws you to the list above, and why now.">
                  <Textarea value={data.whyUniversities} onChange={v => set('whyUniversities', v)} rows={4} />
                </Field>
                <Field label="Anything Else? · optional" hint="Anything else you'd like us to know about you.">
                  <Textarea value={data.aboutYou} onChange={v => set('aboutYou', v)} rows={4} />
                </Field>
              </Fieldset>
            )}
            {/* STEP 3 — send */}
            {step === 3 && (
              <Fieldset title="Before you send." sub="A last look at what reaches our pouch.">
                <Summary data={data} />
                {sendError && (
                  <div style={{ fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.1em', color: T.GOLD, marginTop: 24 }}>
                    · Something went wrong sending this — please try again, or email us at{' '}
                    <a href="mailto:connect@28N77E.in">connect@28N77E.in</a>.
                  </div>
                )}
              </Fieldset>
            )}

            {/* Honeypot — hidden from people; spam bots tend to tick it */}
            <input type="checkbox" name="botcheck" checked={data.botcheck} onChange={e => set('botcheck', e.target.checked)}
              style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            {/* Nav */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 48, paddingTop: 32, borderTop: `1px solid ${T.RULE_DARK}` }}>
              <button onClick={back} disabled={step === 0 || sending} style={{
                fontFamily: T.MONO, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
                background: 'transparent', border: 'none', color: T.PAPER, opacity: step === 0 ? 0.3 : 0.7,
                cursor: step === 0 ? 'default' : 'pointer', padding: '12px 0',
              }}>← Back</button>
              {step < steps.length - 1 ? (
                <button onClick={next} style={{
                  fontFamily: T.SANS, fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
                  background: T.PAPER, color: T.INK, border: 'none', padding: '16px 32px', cursor: 'pointer',
                }}>Continue &nbsp;→</button>
              ) : (
                <button onClick={send} disabled={sending} style={{
                  fontFamily: T.SANS, fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
                  background: T.GOLD, color: T.INK, border: 'none', padding: '16px 32px',
                  cursor: sending ? 'default' : 'pointer', opacity: sending ? 0.6 : 1,
                }}>{sending ? 'Sending…' : <React.Fragment>Send &nbsp;✍</React.Fragment>}</button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  };

  // ─────────────── Form primitives ───────────────
  function Fieldset({ title, sub, children }) {
    return (
      <div>
        <div style={{ fontFamily: T.SERIF, fontSize: 36, fontWeight: 300, letterSpacing: '-0.015em', lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ fontFamily: T.SERIF, fontSize: 16, fontStyle: 'italic', opacity: 0.7, marginTop: 10, marginBottom: 40 }}>
          {sub}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>{children}</div>
      </div>
    );
  }
  function Grid2({ children }) {
    return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>{children}</div>;
  }
  function Field({ label, err, hint, children }) {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <label style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.65, color: T.PAPER }}>{label}</label>
          {err && <span style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.1em', color: T.GOLD }}>· {err}</span>}
        </div>
        {children}
        {hint && <div style={{ fontFamily: T.SERIF, fontSize: 13, fontStyle: 'italic', opacity: 0.55, marginTop: 8 }}>{hint}</div>}
      </div>
    );
  }
  function Input({ value, onChange, type = 'text', placeholder }) {
    return (
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{
        width: '100%', background: 'transparent', border: 'none',
        borderBottom: `1px solid rgba(245,239,228,0.3)`,
        fontFamily: T.SERIF, fontSize: 22, color: T.PAPER,
        padding: '8px 0', outline: 'none',
        transition: 'border-color .15s',
      }}
        onFocus={e => e.currentTarget.style.borderColor = T.GOLD}
        onBlur={e => e.currentTarget.style.borderColor = 'rgba(245,239,228,0.3)'}
      />
    );
  }
  function Select({ value, onChange, options, placeholder }) {
    return (
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: '100%', background: T.INK, border: 'none',
        borderBottom: `1px solid rgba(245,239,228,0.3)`,
        fontFamily: T.SERIF, fontSize: 22, color: value ? T.PAPER : 'rgba(245,239,228,0.55)',
        padding: '8px 0', outline: 'none', cursor: 'pointer',
        transition: 'border-color .15s',
      }}
        onFocus={e => e.currentTarget.style.borderColor = T.GOLD}
        onBlur={e => e.currentTarget.style.borderColor = 'rgba(245,239,228,0.3)'}
      >
        <option value="" disabled>{placeholder || 'Select…'}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  }
  function Textarea({ value, onChange, rows = 4 }) {
    return (
      <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} style={{
        width: '100%', background: 'transparent', border: `1px solid rgba(245,239,228,0.3)`,
        fontFamily: T.SERIF, fontSize: 17, color: T.PAPER, lineHeight: 1.6,
        padding: 20, outline: 'none', resize: 'vertical', fontStyle: 'italic',
        transition: 'border-color .15s',
      }}
        onFocus={e => e.currentTarget.style.borderColor = T.GOLD}
        onBlur={e => e.currentTarget.style.borderColor = 'rgba(245,239,228,0.3)'}
      />
    );
  }
  function Summary({ data }) {
    const rows = [
      ['Name', `${data.firstName} ${data.lastName}`],
      ['Email', data.email],
      ['Phone', data.phone || '—'],
      ['Track', data.track],
      ['Current School', data.currentSchool || '—'],
      ['Curriculum', data.curriculum === 'Other' ? (data.curriculumOther || 'Other')
        : data.curriculum === 'State Board' ? (data.curriculumState ? `State Board (${data.curriculumState})` : 'State Board')
        : (data.curriculum || '—')],
      ['Year', data.year],
      ['School Scores', data.gpa],
      ['Tests', data.test || '—'],
      ['Institutions', data.schools.filter(s => s.trim()).join(' · ') || '—'],
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', padding: '16px 0', borderBottom: `1px solid ${T.RULE_DARK}` }}>
            <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.5 }}>{k}</div>
            <div style={{ fontFamily: T.SERIF, fontSize: 18 }}>{v}</div>
          </div>
        ))}
        {[
          ['Extracurriculars', data.extracurriculars],
          ['Why These Universities?', data.whyUniversities],
          ['Anything Else?', data.aboutYou],
        ].filter(([, v]) => v).map(([label, v]) => (
          <div key={label} style={{ padding: '24px 0 0' }}>
            <div style={{ fontFamily: T.MONO, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.5, marginBottom: 14 }}>{label}</div>
            <div style={{ fontFamily: T.SERIF, fontSize: 18, fontStyle: 'italic', lineHeight: 1.65, opacity: 0.9, padding: 24, background: 'rgba(245,239,228,0.04)', border: `1px solid ${T.RULE_DARK}` }}>
              {v}
            </div>
          </div>
        ))}
      </div>
    );
  }
})();

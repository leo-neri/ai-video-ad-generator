/* global React */
const { useState } = React;

// ─── Primitives ────────────────────────────────────────────────────────────
const Eyebrow = ({ color = 'var(--lime)', children }) => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 11, color,
    letterSpacing: '0.2em', textTransform: 'uppercase',
  }}>{children}</div>
);

const Spectrum = ({ height = 4 }) => (
  <div style={{
    height,
    background: 'linear-gradient(90deg, var(--magenta), var(--orange) 16%, var(--yellow) 33%, var(--lime) 50%, var(--cyan) 66%, var(--blue) 83%, var(--violet))',
  }} />
);

const SectionRule = () => (
  <div style={{ height: 1, background: 'var(--line)' }} />
);

const Button = ({ variant = 'primary', children, icon, onClick, glow }) => {
  const [hover, setHover] = useState(false);
  const base = {
    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14,
    padding: '12px 18px', borderRadius: 'var(--r-md)', border: '1px solid transparent',
    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
    transition: 'all var(--dur-micro) var(--ease)',
    letterSpacing: '-0.005em',
  };
  const variants = {
    primary:   { background: 'var(--magenta)', color: '#04060f',
                 boxShadow: hover ? 'var(--shadow-glow-magenta)' : 'none' },
    success:   { background: 'var(--lime)', color: '#04060f',
                 boxShadow: hover ? 'var(--shadow-glow-lime)' : 'none' },
    secondary: { background: 'transparent', color: 'var(--fg-bone)',
                 borderColor: hover ? 'var(--fg-bone)' : 'var(--line)' },
    ghost:     { background: 'transparent', color: hover ? 'var(--fg-bone)' : 'var(--fg-fog)' },
  };
  return (
    <button style={{ ...base, ...variants[variant] }}
            onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
            onClick={onClick}>
      {children}
      {icon && <i data-lucide={icon} style={{ width: 16, height: 16 }} />}
    </button>
  );
};

// Live-rendered Lucide icon helper (forces createIcons on mount)
const Icon = ({ name, size = 16, color, style }) => {
  React.useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return <i data-lucide={name} style={{ width: size, height: size, color, ...style }} />;
};

// ─── Top nav ────────────────────────────────────────────────────────────────
const TopNav = () => (
  <header style={{
    position: 'sticky', top: 0, zIndex: 40, height: 64,
    background: 'rgba(10,17,36,0.6)', backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--line)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px',
  }}>
    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img src="../../assets/monogram.svg" alt="HY" width="28" height="28"/>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '-0.5px', color: 'var(--fg-bone)' }}>HELL YEAH</div>
    </a>
    <nav style={{ display: 'flex', gap: 28, fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-fog)' }}>
      <a href="#" style={navLink}>Product</a>
      <a href="#" style={navLink}>Showcase</a>
      <a href="#" style={navLink}>Pricing</a>
      <a href="#" style={navLink}>Manifesto</a>
      <a href="#" style={navLink}>Log in</a>
    </nav>
    <div style={{ display: 'flex', gap: 10 }}>
      <Button variant="secondary">Book a demo</Button>
      <Button variant="primary" icon="arrow-right">Get in</Button>
    </div>
  </header>
);
const navLink = { color: 'var(--fg-fog)', textDecoration: 'none', fontWeight: 500 };

// ─── Hero ───────────────────────────────────────────────────────────────────
const Hero = () => (
  <section style={{
    position: 'relative', padding: '88px 32px 96px', overflow: 'hidden',
  }}>
    {/* spotlights */}
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 22% 20%, rgba(255,46,136,0.28), transparent 60%)' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 55% 60% at 80% 70%, rgba(0,224,255,0.18), transparent 60%)' }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(../../assets/grain.svg)', backgroundSize: 240, opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }} />

    <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'center' }}>
      <div>
        <Eyebrow color="var(--lime)">v4.0 — Now with auto‑captions in 41 languages</Eyebrow>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 9vw, 144px)',
          lineHeight: 0.88, letterSpacing: '-0.03em', color: 'var(--fg-bone)',
          margin: '20px 0 28px', textWrap: 'balance',
        }}>
          MAKE&nbsp;THE&nbsp;AD.<br/>
          <span style={{ color: 'var(--yellow)' }}>TAKE&nbsp;THE&nbsp;MONEY.</span>
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 20, color: 'var(--fg-fog)',
          maxWidth: 560, lineHeight: 1.45, margin: '0 0 32px',
        }}>
          Hell Yeah turns a prompt into a finished ad in 90 seconds — fully edited,
          captioned, and ready to ship. No editor. No agency. No excuses.
        </p>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button variant="primary" icon="arrow-right">Render your first ad</Button>
          <Button variant="secondary" icon="play">See it work</Button>
        </div>
        <div style={{ marginTop: 28, display: 'flex', gap: 24, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mist)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span><span style={{ color: 'var(--lime)' }}>●</span> 14‑day free trial</span>
          <span>No credit card</span>
          <span>Cancel whenever</span>
        </div>
      </div>

      <HeroAdPreview />
    </div>
  </section>
);

const HeroAdPreview = () => (
  <div style={{ position: 'relative' }}>
    <div style={{
      aspectRatio: '9/16', maxWidth: 360, marginLeft: 'auto',
      background: 'var(--ink-marine)', borderRadius: 'var(--r-lg)',
      border: '1px solid var(--ink-tide)', overflow: 'hidden', position: 'relative',
      boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,46,136,0.3), 0 0 60px -20px rgba(255,46,136,0.4)',
    }}>
      <img src="../../assets/placeholder-vertical-ad.svg" alt="Ad preview" style={{ width: '100%', height: '100%', display: 'block' }} />
      {/* overlay UI chrome */}
      <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 10, padding: '4px 8px',
          background: 'rgba(4,6,15,0.7)', backdropFilter: 'blur(8px)',
          color: 'var(--lime)', borderRadius: 'var(--r-pill)', letterSpacing: '0.1em',
        }}><span style={{ display: 'inline-block', width: 6, height: 6, background: 'var(--lime)', borderRadius: '50%', marginRight: 6 }}></span>LIVE</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, padding: '4px 8px', background: 'rgba(4,6,15,0.7)', backdropFilter: 'blur(8px)', color: 'var(--fg-bone)', borderRadius: 'var(--r-pill)' }}>00:09</div>
      </div>
    </div>
    {/* Floating stat card */}
    <div style={{
      position: 'absolute', bottom: -16, left: -24,
      background: 'var(--ink-surface-1)', border: '1px solid var(--line)',
      borderRadius: 'var(--r-md)', padding: '12px 16px',
      fontFamily: 'var(--font-mono)', boxShadow: '0 12px 32px -8px rgba(0,0,0,0.6)',
    }}>
      <div style={{ fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Rendered in</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--lime)', lineHeight: 1, marginTop: 2 }}>87s</div>
    </div>
    <div style={{
      position: 'absolute', top: 24, right: -28,
      background: 'var(--ink-surface-1)', border: '1px solid var(--line)',
      borderRadius: 'var(--r-md)', padding: '12px 16px',
      fontFamily: 'var(--font-mono)', boxShadow: '0 12px 32px -8px rgba(0,0,0,0.6)',
    }}>
      <div style={{ fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>ROAS</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--yellow)', lineHeight: 1, marginTop: 2 }}>4.2×</div>
    </div>
  </div>
);

// ─── Ticker strip ───────────────────────────────────────────────────────────
const TickerStrip = () => {
  const items = [
    'Used by closers at 2,400+ SaaS shops',
    '$14M in ad spend rendered last month',
    '90s avg render time',
    '41 languages, auto‑captioned',
    'Ships to Meta · TikTok · YouTube · X',
  ];
  return (
    <div style={{ background: 'var(--ink-marine)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: 64, padding: '18px 32px', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-fog)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {[...items, ...items].map((it, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: 'var(--magenta)' }}>●</span>{it}
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── How it works ───────────────────────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
    { n: '01', accent: 'var(--magenta)', title: 'Type the prompt', body: 'Tell Hell Yeah what you sell, what you want to say, and where it ships. One paragraph is plenty.' },
    { n: '02', accent: 'var(--yellow)',  title: 'Render the ad',   body: 'Storyboard, voiceover, footage, music, captions — generated and cut together in 90 seconds.' },
    { n: '03', accent: 'var(--lime)',    title: 'Ship the spot',   body: 'Push straight to Meta, TikTok, YouTube, or X. Or download. Or A/B six variants at once.' },
  ];
  return (
    <section style={{ padding: '96px 32px', maxWidth: 1280, margin: '0 auto' }}>
      <Eyebrow>How it works</Eyebrow>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 88px)',
        lineHeight: 0.92, letterSpacing: '-0.02em', color: 'var(--fg-bone)',
        margin: '12px 0 56px', maxWidth: 880,
      }}>Three steps. <span style={{ color: 'var(--cyan)' }}>One render.</span> Zero excuses.</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {steps.map(s => (
          <div key={s.n} style={{
            background: 'var(--ink-surface-1)', border: '1px solid var(--line)',
            borderRadius: 'var(--r-md)', padding: 24, position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: s.accent }} />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: s.accent, letterSpacing: '0.1em' }}>{s.n}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: '-0.01em', color: 'var(--fg-bone)', margin: '20px 0 8px' }}>{s.title}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-fog)', margin: 0, lineHeight: 1.5 }}>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── Showcase grid ──────────────────────────────────────────────────────────
const ShowcaseGrid = () => {
  const shows = [
    { brand: 'Beacon CRM',  body: '"Cut our CAC in half. CFO is unreasonably happy."', accent: 'var(--magenta)', kpi: '−48% CAC', tag: 'B2B SaaS' },
    { brand: 'Knot',        body: '"Six variants in an afternoon. Our best ad ever was rendered while I got coffee."', accent: 'var(--cyan)', kpi: '4.2× ROAS', tag: 'Productivity' },
    { brand: 'Mercury Pay', body: '"We fired the agency. Hell Yeah ships faster and the cuts are sharper."', accent: 'var(--lime)', kpi: '12× output', tag: 'Fintech' },
    { brand: 'Pyre',        body: '"Our LinkedIn engagement tripled. Sales chasing us instead of the other way around."', accent: 'var(--yellow)', kpi: '3.1× engagement', tag: 'Dev tools' },
  ];
  return (
    <section style={{ padding: '64px 32px 96px', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 32 }}>
        <div>
          <Eyebrow color="var(--cyan)">Receipts</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 5vw, 72px)', letterSpacing: '-0.02em', color: 'var(--fg-bone)', margin: '12px 0 0' }}>The proof is in the P&amp;L.</h2>
        </div>
        <a href="#" style={{ color: 'var(--cyan)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14 }}>All case studies →</a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {shows.map((s, i) => (
          <article key={i} style={{
            background: 'var(--ink-surface-1)', border: '1px solid var(--line)',
            borderRadius: 'var(--r-md)', padding: 24, display: 'grid',
            gridTemplateColumns: '120px 1fr', gap: 20, alignItems: 'center',
          }}>
            <div style={{
              aspectRatio: '9/16', borderRadius: 'var(--r-sm)',
              background: `radial-gradient(ellipse at 30% 20%, ${s.accent}55, transparent 60%), var(--ink-abyss)`,
              border: `1px solid ${s.accent}55`,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', padding: 8,
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--fg-bone)', letterSpacing: '-0.02em' }}>{s.brand.split(' ')[0].toUpperCase()}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>{s.tag} · {s.brand}</div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, color: 'var(--fg-bone)', margin: '0 0 12px', lineHeight: 1.35 }}>{s.body}</p>
              <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: s.accent, letterSpacing: '-0.01em' }}>{s.kpi}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

// ─── Pricing ────────────────────────────────────────────────────────────────
const Pricing = () => {
  const tiers = [
    { name: 'Closer',   price: '$49',  per: '/mo', accent: 'var(--cyan)',    blurb: 'Solo operators warming up.', features: ['20 renders / mo', '9:16 + 1:1 outputs', 'Auto‑captions', 'Watermark on'] },
    { name: 'Operator', price: '$249', per: '/mo', accent: 'var(--magenta)', blurb: 'Where the money is made.',  featured: true, features: ['Unlimited renders', 'All aspect ratios', '6 brand voices', 'A/B variants', 'Ship to Meta / TikTok / YT / X', 'No watermark'] },
    { name: 'Cartel',   price: 'Talk', per: '',    accent: 'var(--violet)',  blurb: 'Studios, agencies, syndicates.', features: ['Everything in Operator', 'Custom brand training', 'Team seats + roles', 'API access', 'Priority render queue', 'A dedicated closer'] },
  ];
  return (
    <section style={{ padding: '96px 32px', maxWidth: 1280, margin: '0 auto' }}>
      <Eyebrow color="var(--yellow)">Pricing</Eyebrow>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 88px)', letterSpacing: '-0.02em', color: 'var(--fg-bone)', margin: '12px 0 12px' }}>Pick your weight class.</h2>
      <p style={{ color: 'var(--fg-fog)', fontSize: 17, margin: '0 0 48px', maxWidth: 560 }}>Every plan renders. Only one prints.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {tiers.map(t => (
          <div key={t.name} style={{
            background: t.featured ? 'var(--ink-surface-2)' : 'var(--ink-surface-1)',
            border: `1px solid ${t.featured ? t.accent : 'var(--line)'}`,
            borderRadius: 'var(--r-md)', padding: 24,
            boxShadow: t.featured ? `0 0 0 1px ${t.accent}55, 0 24px 60px -20px ${t.accent}30` : 'none',
            position: 'relative',
          }}>
            {t.featured && <div style={{
              position: 'absolute', top: -10, left: 24, background: t.accent, color: '#04060f',
              fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
              padding: '3px 8px', borderRadius: 'var(--r-pill)',
            }}>MOST PRINT</div>}
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--fg-bone)', letterSpacing: '-0.01em', margin: 0 }}>{t.name}</h3>
            </div>
            <p style={{ color: 'var(--fg-fog)', fontSize: 13, margin: '0 0 20px' }}>{t.blurb}</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 20 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 56, color: t.accent, letterSpacing: '-0.02em', lineHeight: 1 }}>{t.price}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-mist)' }}>{t.per}</span>
            </div>
            <Button variant={t.featured ? 'primary' : 'secondary'} icon="arrow-right">{t.name === 'Cartel' ? 'Book a call' : 'Get in'}</Button>
            <ul style={{ listStyle: 'none', padding: 0, margin: '24px 0 0' }}>
              {t.features.map(f => (
                <li key={f} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '6px 0', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-fog)', borderTop: '1px solid var(--line-soft)' }}>
                  <span style={{ color: t.accent, marginTop: 2 }}>→</span>{f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── Big CTA ────────────────────────────────────────────────────────────────
const BigCTA = () => (
  <section style={{ position: 'relative', padding: '120px 32px', overflow: 'hidden', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,46,136,0.2), transparent 65%)' }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(../../assets/grain.svg)', backgroundSize: 240, opacity: 0.3, mixBlendMode: 'overlay' }} />
    <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 10vw, 160px)',
        letterSpacing: '-0.03em', color: 'var(--fg-bone)', lineHeight: 0.88, margin: 0,
      }}>STOP READING. <br/><span style={{ color: 'var(--yellow)' }}>START PRINTING.</span></h2>
      <p style={{ color: 'var(--fg-fog)', fontSize: 19, marginTop: 24 }}>The ad you'd ship tomorrow renders in 90 seconds. Try it. We'll wait.</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32 }}>
        <Button variant="primary" icon="arrow-right">Render your first ad</Button>
        <Button variant="ghost">No, really, I'll wait</Button>
      </div>
    </div>
  </section>
);

// ─── Footer ─────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ background: 'var(--ink-abyss)' }}>
    <Spectrum height={3} />
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 32px 32px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 24 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <img src="../../assets/monogram.svg" alt="HY" width="28" height="28"/>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '-0.5px', color: 'var(--fg-bone)' }}>HELL YEAH</div>
        </div>
        <p style={{ color: 'var(--fg-mist)', fontSize: 13, maxWidth: 320, margin: 0 }}>Prompt videos. Print money. The Wall Street of digital ads.</p>
      </div>
      {[
        { h: 'Product', items: ['Render', 'Variants', 'Captions', 'API', 'Changelog'] },
        { h: 'Company', items: ['Manifesto', 'Pricing', 'Careers', 'Customers'] },
        { h: 'Resources', items: ['Docs', 'Templates', 'Status', 'Brand kit'] },
        { h: 'Legal', items: ['Terms', 'Privacy', 'Acceptable use'] },
      ].map(col => (
        <div key={col.h}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>{col.h}</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {col.items.map(i => <li key={i} style={{ padding: '4px 0' }}><a href="#" style={{ color: 'var(--fg-fog)', fontSize: 13 }}>{i}</a></li>)}
          </ul>
        </div>
      ))}
    </div>
    <div style={{ borderTop: '1px solid var(--line)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', maxWidth: 1280, margin: '0 auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mist)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
      <span>© 2026 Hell Yeah, Inc.</span>
      <span>Made with smug satisfaction in NYC.</span>
    </div>
  </footer>
);

Object.assign(window, {
  Eyebrow, Spectrum, SectionRule, Button, Icon,
  TopNav, Hero, HeroAdPreview, TickerStrip, HowItWorks,
  ShowcaseGrid, Pricing, BigCTA, Footer,
});

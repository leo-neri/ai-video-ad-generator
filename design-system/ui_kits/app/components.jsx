/* global React */
const { useState, useEffect } = React;

const Ic = ({ name, size = 16, color, style }) => {
  useEffect(() => { window.lucide && window.lucide.createIcons(); });
  return <i data-lucide={name} style={{ width: size, height: size, color, display: 'inline-flex', ...style }} />;
};

// ─── Sidebar ────────────────────────────────────────────────────────────────
const Sidebar = ({ active, setActive }) => {
  const items = [
    { id: 'brief',    label: 'New brief', icon: 'wand-sparkles', accent: 'var(--magenta)' },
    { id: 'canvas',   label: 'Render',    icon: 'film',          accent: 'var(--yellow)' },
    { id: 'library',  label: 'Library',   icon: 'layers',        accent: 'var(--cyan)' },
    { id: 'insights', label: 'Insights',  icon: 'trending-up',   accent: 'var(--lime)' },
  ];
  return (
    <aside style={{
      width: 240, background: 'var(--ink-marine)',
      borderRight: '1px solid var(--line)', display: 'flex', flexDirection: 'column',
      flexShrink: 0,
    }}>
      <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderBottom: '1px solid var(--line)' }}>
        <img src="../../assets/monogram.svg" alt="HY" width="24" height="24"/>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '-0.5px', color: 'var(--fg-bone)' }}>HELL YEAH</div>
      </div>
      <nav style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map(it => {
          const on = active === it.id;
          return (
            <button key={it.id} onClick={() => setActive(it.id)} style={{
              all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px', borderRadius: 'var(--r-sm)',
              background: on ? 'var(--ink-surface-2)' : 'transparent',
              color: on ? 'var(--fg-bone)' : 'var(--fg-fog)',
              fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
              borderLeft: on ? `2px solid ${it.accent}` : '2px solid transparent',
              paddingLeft: on ? 10 : 12,
            }}>
              <Ic name={it.icon} size={16} />
              {it.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: 12, borderTop: '1px solid var(--line)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Renders this month</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 24, color: 'var(--fg-bone)' }}>128</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mist)' }}>/ unlimited</span>
        </div>
        <div style={{ height: 4, background: 'var(--ink-surface-2)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '34%', background: 'linear-gradient(90deg, var(--magenta), var(--yellow), var(--lime))' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, padding: '6px 8px', borderRadius: 'var(--r-sm)', background: 'var(--ink-surface-1)' }}>
          <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--violet)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 13, color: '#04060f' }}>R</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-bone)' }}>Ravi K.</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--violet)' }}>CARTEL</div>
          </div>
          <Ic name="chevron-up" size={14} color="var(--fg-mist)"/>
        </div>
      </div>
    </aside>
  );
};

// ─── Top bar ────────────────────────────────────────────────────────────────
const TopBar = ({ title, eyebrow, rightSlot }) => (
  <div style={{
    height: 56, background: 'var(--ink-marine)', borderBottom: '1px solid var(--line)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px',
  }}>
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{eyebrow}</div>
      <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15, color: 'var(--fg-bone)', marginTop: 2 }}>{title}</div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {rightSlot}
    </div>
  </div>
);

// ─── Button (smaller, app-density) ─────────────────────────────────────────
const Btn = ({ variant = 'primary', children, icon, onClick, size = 'md' }) => {
  const [hover, setHover] = useState(false);
  const sizes = {
    sm: { padding: '6px 10px', fontSize: 12 },
    md: { padding: '8px 14px', fontSize: 13 },
  };
  const variants = {
    primary:   { background: 'var(--magenta)', color: '#04060f', boxShadow: hover ? 'var(--shadow-glow-magenta)' : 'none' },
    success:   { background: 'var(--lime)',    color: '#04060f', boxShadow: hover ? 'var(--shadow-glow-lime)' : 'none' },
    secondary: { background: 'transparent',    color: 'var(--fg-bone)', border: `1px solid ${hover ? 'var(--fg-bone)' : 'var(--line)'}` },
    ghost:     { background: 'transparent',    color: hover ? 'var(--fg-bone)' : 'var(--fg-fog)' },
  };
  return (
    <button onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: 'var(--font-body)', fontWeight: 600, borderRadius: 'var(--r-sm)',
        transition: 'all var(--dur-micro) var(--ease)',
        ...sizes[size], ...variants[variant],
      }}>
      {children}
      {icon && <Ic name={icon} size={14} />}
    </button>
  );
};

// ─── Brief composer ─────────────────────────────────────────────────────────
const BriefComposer = ({ onRender }) => {
  const [prompt, setPrompt] = useState('A 9:16 spot for Beacon CRM, neon-noir, voiceover slick and smug, 12s. Hook: "Stop closing in spreadsheets." End on the logo + a one-line CTA.');
  const [aspect, setAspect] = useState('9:16');
  const [duration, setDuration] = useState('12s');
  const [voice, setVoice] = useState('Smug Closer');

  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '40px 48px 80px', position: 'relative' }}>
      {/* spotlight */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 20% 0%, rgba(255,46,136,0.12), transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', maxWidth: 880, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--lime)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>New brief · #4129</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 64, letterSpacing: '-0.02em', lineHeight: 0.95, color: 'var(--fg-bone)', margin: '12px 0 32px' }}>
          What are we <span style={{ color: 'var(--yellow)' }}>printing</span> today?
        </h1>

        <div style={{ background: 'var(--ink-surface-1)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 0 }}>
          <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={5} style={{
            width: '100%', background: 'transparent', border: 0, outline: 0, resize: 'none',
            padding: 18, color: 'var(--fg-bone)', fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.45,
          }}/>
          <div style={{ borderTop: '1px solid var(--line)', padding: 12, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <ChipGroup label="Aspect"   value={aspect}   setValue={setAspect}   options={['9:16','1:1','16:9','4:5']} />
            <Divider/>
            <ChipGroup label="Duration" value={duration} setValue={setDuration} options={['06s','12s','30s','60s']} />
            <Divider/>
            <ChipGroup label="Voice"    value={voice}    setValue={setVoice}    options={['Smug Closer','Cool Operator','Late-night DJ','None']} />
            <div style={{ flex: 1 }}/>
            <Btn variant="ghost"   icon="paperclip" size="md">Attach brand kit</Btn>
            <Btn variant="primary" icon="zap"       size="md" onClick={onRender}>Render</Btn>
          </div>
        </div>

        {/* Suggestions */}
        <div style={{ marginTop: 32 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Recipes</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { t: 'Hook + product + CTA', s: 'The clean 12s closer.', accent: 'var(--magenta)' },
              { t: 'Problem → solution → flex', s: 'For SaaS that\'s already winning.', accent: 'var(--cyan)' },
              { t: 'Founder talking head', s: 'B-roll, lower thirds, money line.', accent: 'var(--lime)' },
            ].map(r => (
              <button key={r.t} style={{
                all: 'unset', cursor: 'pointer', background: 'var(--ink-surface-1)',
                border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 16,
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, height: 2, width: 32, background: r.accent }} />
                <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: 'var(--fg-bone)' }}>{r.t}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--fg-mist)', marginTop: 4 }}>{r.s}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Divider = () => <span style={{ width: 1, height: 22, background: 'var(--line)' }} />;

const ChipGroup = ({ label, value, setValue, options }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 4 }}>{label}</span>
    {options.map(o => (
      <button key={o} onClick={() => setValue(o)} style={{
        all: 'unset', cursor: 'pointer',
        padding: '4px 10px', borderRadius: 'var(--r-pill)',
        fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
        background: value === o ? 'var(--magenta)' : 'var(--ink-surface-2)',
        color: value === o ? '#04060f' : 'var(--fg-fog)',
        border: `1px solid ${value === o ? 'var(--magenta)' : 'var(--line)'}`,
      }}>{o}</button>
    ))}
  </div>
);

// ─── Render canvas ──────────────────────────────────────────────────────────
const RenderCanvas = () => {
  const [activeVariant, setActiveVariant] = useState(2);
  const [playing, setPlaying] = useState(true);

  return (
    <div style={{ flex: 1, display: 'flex', minWidth: 0 }}>
      {/* Variant rail */}
      <div style={{ width: 88, borderRight: '1px solid var(--line)', background: 'var(--ink-marine)', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center' }}>Variants</div>
        {[1,2,3,4,5,6].map(i => {
          const on = i === activeVariant;
          const accents = ['var(--magenta)','var(--orange)','var(--yellow)','var(--lime)','var(--cyan)','var(--violet)'];
          return (
            <button key={i} onClick={() => setActiveVariant(i)} style={{
              all: 'unset', cursor: 'pointer', aspectRatio: '9/16', borderRadius: 'var(--r-sm)',
              background: `radial-gradient(ellipse at 30% 20%, ${accents[i-1]}55, transparent 60%), var(--ink-abyss)`,
              border: `1px solid ${on ? accents[i-1] : 'var(--line)'}`,
              position: 'relative', boxShadow: on ? `0 0 12px -2px ${accents[i-1]}` : 'none',
            }}>
              <span style={{ position: 'absolute', top: 4, left: 6, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--fg-bone)' }}>v{i}</span>
            </button>
          );
        })}
        <button style={{
          all: 'unset', cursor: 'pointer', aspectRatio: '9/16', borderRadius: 'var(--r-sm)',
          border: '1px dashed var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-mist)',
        }}><Ic name="plus" size={14}/></button>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,46,136,0.08), transparent 60%)' }}/>
          <div style={{
            position: 'relative', height: '78%', aspectRatio: '9/16', borderRadius: 'var(--r-md)',
            background: 'var(--ink-marine)', overflow: 'hidden',
            boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8), 0 0 0 1px var(--line)',
          }}>
            <img src="../../assets/placeholder-vertical-ad.svg" alt="Render" style={{ width: '100%', height: '100%', display: 'block' }}/>
            <div style={{ position: 'absolute', top: 12, left: 12, fontFamily: 'var(--font-mono)', fontSize: 10, padding: '3px 8px', background: 'rgba(4,6,15,0.7)', backdropFilter: 'blur(8px)', color: 'var(--lime)', borderRadius: 'var(--r-pill)' }}>● LIVE PREVIEW · v{activeVariant}</div>
            <div style={{ position: 'absolute', top: 12, right: 12, fontFamily: 'var(--font-mono)', fontSize: 10, padding: '3px 8px', background: 'rgba(4,6,15,0.7)', backdropFilter: 'blur(8px)', color: 'var(--fg-bone)', borderRadius: 'var(--r-pill)' }}>9:16 · 1080p</div>
          </div>
        </div>

        <Timeline playing={playing} setPlaying={setPlaying}/>
      </div>

      {/* Right panel */}
      <SidePanel/>
    </div>
  );
};

const Timeline = ({ playing, setPlaying }) => {
  const clips = [
    { c: 'var(--magenta)', w: 18, t: 'Hook' },
    { c: 'var(--orange)',  w: 14, t: 'Pain' },
    { c: 'var(--yellow)',  w: 22, t: 'Product' },
    { c: 'var(--lime)',    w: 16, t: 'Proof' },
    { c: 'var(--cyan)',    w: 18, t: 'CTA' },
    { c: 'var(--violet)',  w: 12, t: 'Logo' },
  ];
  return (
    <div style={{ background: 'var(--ink-marine)', borderTop: '1px solid var(--line)', padding: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
        <button onClick={() => setPlaying(!playing)} style={{
          all: 'unset', cursor: 'pointer', width: 32, height: 32, borderRadius: '50%',
          background: 'var(--magenta)', color: '#04060f', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow-magenta)',
        }}>
          <Ic name={playing ? 'pause' : 'play'} size={14}/>
        </button>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-bone)' }}>00:04 <span style={{ color: 'var(--fg-mist)' }}>/ 00:12</span></div>
        <div style={{ flex: 1 }}/>
        <Btn variant="ghost" icon="undo-2" size="sm">Undo</Btn>
        <Btn variant="ghost" icon="scissors" size="sm">Split</Btn>
        <Btn variant="ghost" icon="captions" size="sm">Captions</Btn>
        <Btn variant="ghost" icon="music-2" size="sm">Audio</Btn>
      </div>
      <div style={{ display: 'flex', gap: 4, height: 36, position: 'relative' }}>
        {clips.map((c, i) => (
          <div key={i} style={{
            flex: c.w, borderRadius: 'var(--r-xs)',
            background: `linear-gradient(180deg, ${c.c}, ${c.c}aa)`,
            display: 'flex', alignItems: 'center', padding: '0 8px',
            fontFamily: 'var(--font-mono)', fontSize: 10, color: '#04060f', fontWeight: 700, letterSpacing: '0.04em',
          }}>{c.t}</div>
        ))}
        <div style={{ position: 'absolute', left: '34%', top: -4, bottom: -4, width: 2, background: 'var(--fg-bone)' }}/>
      </div>
    </div>
  );
};

const SidePanel = () => (
  <div style={{ width: 320, borderLeft: '1px solid var(--line)', background: 'var(--ink-marine)', overflow: 'auto' }}>
    <Tabs/>
    <div style={{ padding: 16 }}>
      <Section title="Brief">
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-fog)', margin: 0, lineHeight: 1.5 }}>9:16 spot for Beacon CRM. Neon-noir, smug voiceover. 12s. Hook: <span style={{ color: 'var(--fg-bone)' }}>"Stop closing in spreadsheets."</span></p>
      </Section>
      <Section title="Voice">
        <Row k="Persona" v="Smug Closer"/>
        <Row k="Tempo"   v="Fast"/>
        <Row k="Accent"  v="NYC, neutral"/>
      </Section>
      <Section title="Captions">
        <Row k="Style"     v="Karaoke · Magenta"/>
        <Row k="Position"  v="Lower third"/>
        <Row k="Languages" v="EN · ES · PT (3)"/>
      </Section>
      <Section title="Ship to">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {[
            { n: 'Meta',    c: 'var(--blue)' },
            { n: 'TikTok',  c: 'var(--magenta)' },
            { n: 'YouTube', c: 'var(--orange)' },
            { n: 'X',       c: 'var(--cyan)' },
          ].map(p => (
            <span key={p.n} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 'var(--r-pill)', background: 'var(--ink-surface-2)', border: '1px solid var(--line)', fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--fg-bone)' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: p.c }}/>{p.n}
            </span>
          ))}
        </div>
      </Section>
      <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
        <Btn variant="secondary" icon="download" size="md">Download</Btn>
        <Btn variant="success"   icon="rocket"   size="md">Ship it</Btn>
      </div>
    </div>
  </div>
);

const Tabs = () => {
  const [tab, setTab] = useState('details');
  const tabs = [{id:'details',l:'Details'},{id:'shots',l:'Shots'},{id:'audio',l:'Audio'},{id:'export',l:'Export'}];
  return (
    <div style={{ display: 'flex', borderBottom: '1px solid var(--line)' }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setTab(t.id)} style={{
          all: 'unset', cursor: 'pointer', flex: 1, padding: '14px 0', textAlign: 'center',
          fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: tab === t.id ? 'var(--fg-bone)' : 'var(--fg-mist)',
          borderBottom: `2px solid ${tab === t.id ? 'var(--magenta)' : 'transparent'}`,
          marginBottom: -1,
        }}>{t.l}</button>
      ))}
    </div>
  );
};

const Section = ({ title, children }) => (
  <div style={{ paddingBottom: 14, marginBottom: 14, borderBottom: '1px solid var(--line-soft)' }}>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{title}</div>
    {children}
  </div>
);

const Row = ({ k, v }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', fontFamily: 'var(--font-body)', fontSize: 13 }}>
    <span style={{ color: 'var(--fg-mist)' }}>{k}</span>
    <span style={{ color: 'var(--fg-bone)' }}>{v}</span>
  </div>
);

// ─── Library ────────────────────────────────────────────────────────────────
const Library = () => {
  const [filter, setFilter] = useState('all');
  const renders = [
    { t: 'Beacon CRM · v3',     tag: 'LIVE',      tagColor: 'var(--lime)',    accent: 'var(--magenta)', meta: '9:16 · 12s · shipped 2d ago', kpi: '4.2× ROAS' },
    { t: 'Knot · onboarding',   tag: 'DRAFT',     tagColor: 'var(--fg-fog)',  accent: 'var(--cyan)',    meta: '1:1 · 30s · saved 5h ago',     kpi: '—' },
    { t: 'Pyre · launch',       tag: 'RENDERING', tagColor: 'var(--yellow)',  accent: 'var(--lime)',    meta: '9:16 · 6s · queued',           kpi: '—' },
    { t: 'Mercury · CTA test',  tag: 'LIVE',      tagColor: 'var(--lime)',    accent: 'var(--yellow)',  meta: '9:16 · 12s · 6 variants',      kpi: '3.1× engagement' },
    { t: 'Beacon · founder cut',tag: 'PAUSED',    tagColor: 'var(--orange)',  accent: 'var(--violet)',  meta: '16:9 · 45s · 1d ago',          kpi: '$12.4k spend' },
    { t: 'Knot · pricing',      tag: 'LIVE',      tagColor: 'var(--lime)',    accent: 'var(--orange)',  meta: '9:16 · 12s · A/B running',     kpi: '2.8× CTR' },
    { t: 'Pyre · holiday spot', tag: 'CHOKED',    tagColor: 'var(--magenta)', accent: 'var(--magenta)', meta: 'failed at 67% · retry',        kpi: '—' },
    { t: 'Mercury · explainer', tag: 'LIVE',      tagColor: 'var(--lime)',    accent: 'var(--cyan)',    meta: '16:9 · 60s · YouTube only',    kpi: '7.2× watch' },
  ];
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'live', label: 'Live', accent: 'var(--lime)' },
    { id: 'draft', label: 'Drafts' },
    { id: 'render', label: 'Rendering', accent: 'var(--yellow)' },
    { id: 'paused', label: 'Paused', accent: 'var(--orange)' },
  ];
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              all: 'unset', cursor: 'pointer', padding: '6px 12px', borderRadius: 'var(--r-pill)',
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 13,
              background: filter === f.id ? 'var(--ink-surface-3)' : 'var(--ink-surface-1)',
              color: filter === f.id ? 'var(--fg-bone)' : 'var(--fg-fog)',
              border: `1px solid ${filter === f.id ? 'var(--fg-bone)' : 'var(--line)'}`,
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              {f.accent && <span style={{ width: 6, height: 6, borderRadius: '50%', background: f.accent }}/>}
              {f.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'var(--ink-surface-1)', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)' }}>
            <Ic name="search" size={14} color="var(--fg-mist)"/>
            <input placeholder="Find a render" style={{ all: 'unset', fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-bone)', width: 200 }}/>
          </div>
          <Btn variant="primary" icon="plus">New brief</Btn>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {renders.map((r, i) => (
          <RenderCard key={i} {...r}/>
        ))}
      </div>
    </div>
  );
};

const RenderCard = ({ t, tag, tagColor, accent, meta, kpi }) => {
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      background: 'var(--ink-surface-1)', border: `1px solid ${hover ? accent : 'var(--line)'}`,
      borderRadius: 'var(--r-md)', overflow: 'hidden', transition: 'border-color var(--dur-micro) var(--ease)', cursor: 'pointer',
    }}>
      <div style={{
        aspectRatio: '9/16', position: 'relative',
        background: `radial-gradient(ellipse at 30% 20%, ${accent}55, transparent 60%), linear-gradient(180deg, var(--ink-surface-2), var(--ink-abyss))`,
        borderBottom: '1px solid var(--line)',
      }}>
        <div style={{ position: 'absolute', top: 8, left: 8, fontFamily: 'var(--font-mono)', fontSize: 9, padding: '2px 6px', background: 'rgba(4,6,15,0.7)', backdropFilter: 'blur(8px)', color: tagColor, borderRadius: 'var(--r-pill)', letterSpacing: '0.08em' }}>● {tag}</div>
        <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--fg-bone)', letterSpacing: '-0.01em', lineHeight: 1 }}>{kpi !== '—' ? kpi : 'IN PROGRESS'}</div>
        </div>
      </div>
      <div style={{ padding: '10px 12px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, color: 'var(--fg-bone)' }}>{t}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: 2 }}>{meta}</div>
      </div>
    </div>
  );
};

// ─── Insights ───────────────────────────────────────────────────────────────
const Insights = () => (
  <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px 80px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
      <StatTile label="Revenue (7d)" value="$248k" delta="+22%" accent="var(--lime)"/>
      <StatTile label="ROAS"          value="4.2×"  delta="+0.4" accent="var(--yellow)"/>
      <StatTile label="Ads shipped"   value="128"   delta="+18"  accent="var(--magenta)"/>
      <StatTile label="Avg CTR"       value="3.1%"  delta="+0.6" accent="var(--cyan)"/>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
      <Panel title="Revenue per ad · last 14 days" sub="Top-funnel TikTok + Meta spend">
        <Chart/>
      </Panel>
      <Panel title="Top performers" sub="By ROAS">
        <Leaderboard/>
      </Panel>
    </div>
  </div>
);

const StatTile = ({ label, value, delta, accent }) => (
  <div style={{ background: 'var(--ink-surface-1)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 16, position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 0, left: 0, height: 2, width: 32, background: accent }}/>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 40, color: 'var(--fg-bone)', letterSpacing: '-0.02em', lineHeight: 1 }}>{value}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: accent, fontWeight: 700 }}>{delta}</span>
    </div>
  </div>
);

const Panel = ({ title, sub, children }) => (
  <div style={{ background: 'var(--ink-surface-1)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 16 }}>
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: 'var(--fg-bone)' }}>{title}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-mist)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 2 }}>{sub}</div>
    </div>
    {children}
  </div>
);

const Chart = () => {
  // Static SVG bar chart with rainbow bars
  const bars = [
    { h: 30, c: 'var(--magenta)' }, { h: 48, c: 'var(--magenta)' },
    { h: 36, c: 'var(--orange)' },  { h: 70, c: 'var(--orange)' },
    { h: 54, c: 'var(--yellow)' },  { h: 82, c: 'var(--yellow)' },
    { h: 68, c: 'var(--lime)' },    { h: 92, c: 'var(--lime)' },
    { h: 76, c: 'var(--cyan)' },    { h: 88, c: 'var(--cyan)' },
    { h: 64, c: 'var(--blue)' },    { h: 100, c: 'var(--blue)' },
    { h: 84, c: 'var(--violet)' },  { h: 96, c: 'var(--violet)' },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 220, paddingTop: 8 }}>
      {bars.map((b, i) => (
        <div key={i} style={{ flex: 1, height: `${b.h}%`, background: b.c, borderRadius: '2px 2px 0 0', opacity: 0.85 }} />
      ))}
    </div>
  );
};

const Leaderboard = () => {
  const rows = [
    { t: 'Beacon · v3',    k: '4.2×', a: 'var(--magenta)' },
    { t: 'Mercury · CTA',  k: '3.8×', a: 'var(--yellow)' },
    { t: 'Knot · pricing', k: '2.9×', a: 'var(--orange)' },
    { t: 'Pyre · launch',  k: '2.4×', a: 'var(--lime)' },
    { t: 'Mercury · expl', k: '1.9×', a: 'var(--cyan)' },
  ];
  return (
    <div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderTop: i ? '1px solid var(--line-soft)' : 'none' }}>
          <div style={{ width: 18, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mist)' }}>{i + 1}.</div>
          <div style={{ width: 28, height: 36, background: `radial-gradient(ellipse at 30% 20%, ${r.a}55, transparent 60%), var(--ink-abyss)`, borderRadius: 'var(--r-xs)', border: `1px solid ${r.a}55` }}/>
          <div style={{ flex: 1, fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-bone)' }}>{r.t}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: r.a }}>{r.k}</div>
        </div>
      ))}
    </div>
  );
};

// ─── App shell ──────────────────────────────────────────────────────────────
const AppShell = () => {
  const [screen, setScreen] = useState('canvas');
  const top = {
    brief:   { eyebrow: 'Brief composer',  title: 'New brief',           right: null },
    canvas:  { eyebrow: 'Render · #4129',  title: 'Beacon CRM · v3',     right: <><Btn variant="ghost" icon="share" size="md">Share</Btn><Btn variant="success" icon="rocket" size="md">Ship it</Btn></> },
    library: { eyebrow: 'Library',         title: 'All renders',         right: null },
    insights:{ eyebrow: 'Insights',        title: 'Performance · 7 days',right: <Btn variant="secondary" icon="download" size="md">Export</Btn> },
  };
  return (
    <div style={{ height: '100vh', display: 'flex', background: 'var(--ink-abyss)' }}>
      <Sidebar active={screen} setActive={setScreen}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar {...top[screen]} rightSlot={top[screen].right} />
        {screen === 'brief'    && <BriefComposer onRender={() => setScreen('canvas')}/>}
        {screen === 'canvas'   && <RenderCanvas/>}
        {screen === 'library'  && <Library/>}
        {screen === 'insights' && <Insights/>}
      </div>
    </div>
  );
};

Object.assign(window, {
  Sidebar, TopBar, Btn, Ic,
  BriefComposer, RenderCanvas, Library, Insights,
  RenderCard, StatTile,
  AppShell,
});

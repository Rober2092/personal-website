import React, { createContext, useContext, useEffect, useState } from 'react';
import { company, languages } from './content';
import portrait from '../assets/hugo-portrait.png';

// ---- language and page -------------------------------------------------

const Ctx = createContext(null);
const useSite = () => useContext(Ctx);

const readLang = () => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl && languages[fromUrl]) return fromUrl;
    const saved = window.localStorage.getItem('lang');
    if (saved && languages[saved]) return saved;
  } catch (e) { /* storage can be blocked; fall through to English */ }
  return 'en';
};

const isDentalPage = () => window.location.pathname.replace(/\/+$/, '').endsWith(company.dentalPath);

// ---- small pieces ------------------------------------------------------

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Mark = ({ light }) => (
  <a href="/" className="flex items-center gap-3">
    <span className={`grid h-9 w-9 place-items-center rounded-md font-display text-lg font-semibold ${light ? 'bg-card text-ink' : 'bg-ink text-card'}`}>A</span>
    <span className="font-display text-[17px] font-semibold tracking-tight">{company.name}</span>
  </a>
);

const Chips = ({ items, dark }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <span key={t} className={`chip ${dark ? 'border-card/20 text-card/75' : 'border-line text-ink/80'}`}>{t}</span>
    ))}
  </div>
);

const SectionHead = ({ head, light }) => (
  <div className="max-w-2xl">
    <p className={`eyebrow ${light === 'accent' ? '!text-card/80' : ''}`}>{head.eyebrow}</p>
    <h2 className="h-display mt-4 text-4xl leading-[1.08] sm:text-5xl">{head.title}</h2>
    {head.body && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-card/75' : 'text-muted'}`}>{head.body}</p>}
  </div>
);

const ProofStrip = ({ items }) => (
  <div className="border-t border-line bg-card">
    <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
      {items.map((p, i) => (
        <div key={p.label} className={`min-w-0 py-7 pr-3 sm:pr-6 ${i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-line pl-4 sm:pl-5 lg:pl-8' : ''}`}>
          <dt className="font-display text-[clamp(1.2rem,6vw,1.875rem)] font-semibold tracking-tight sm:text-4xl">{p.figure}</dt>
          <dd className="mt-2 text-sm leading-snug text-muted">{p.label}</dd>
        </div>
      ))}
    </dl>
  </div>
);

// ---- navigation --------------------------------------------------------

const Nav = () => {
  const { t, lang, setLang, home, dental } = useSite();
  const [open, setOpen] = useState(false);
  const other = lang === 'en' ? 'es' : 'en';
  const links = t.nav.map((n) => ({ ...n, href: home + n.href }));
  const LangButton = ({ className }) => (
    <button type="button" onClick={() => setLang(other)} lang={other} aria-label={t.ui.switchTo}
      className={`min-h-[40px] min-w-[44px] rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-wide text-muted transition-colors hover:border-ink hover:text-ink xl:min-h-0 ${className || ''}`}>
      {t.ui.switchCode}
    </button>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Mark />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {links.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] text-muted transition-colors hover:text-ink">{n.label}</a>
          ))}
          <a href={company.dentalPath} aria-current={dental ? 'page' : undefined}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[15px] font-medium transition-colors ${dental ? 'border-ink bg-ink text-card' : 'border-accent/40 text-accent hover:border-accent hover:bg-accent hover:text-card'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dental ? 'bg-accent' : 'bg-current'}`} aria-hidden="true" />{t.ui.openDentalNav}
          </a>
          <LangButton />
          <a href={`${home}#contact`} className="btn-primary !px-5 !py-2">{t.ui.bookCall}</a>
        </nav>
        <div className="flex items-center gap-2 xl:hidden">
          <LangButton />
          <button type="button" className="min-h-[40px] rounded-md border border-line px-3.5 py-2 text-sm" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? t.ui.close : t.ui.menu}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper xl:hidden" aria-label="Mobile">
          <div className="wrap flex flex-col py-3">
            {[...links, { label: t.ui.openDentalLink, href: company.dentalPath }, { label: t.ui.bookCall, href: `${home}#contact` }].map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line/60 py-3.5 text-base last:border-0">{n.label}</a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

// ---- home: hero --------------------------------------------------------

const Layer = ({ layer, dark }) => {
  const { t } = useSite();
  return (
    <div className={`rounded-xl border p-4 ${dark ? 'border-ink bg-ink text-card' : 'border-line bg-card'}`}>
      <div className="flex items-center justify-between">
        <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${dark ? 'text-card/60' : 'text-muted'}`}>{layer.label}</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{t.ui.running}
        </span>
      </div>
      <p className="mt-2 font-display text-lg font-semibold tracking-tight">{layer.title}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {layer.items.map((i) => (
          <span key={i} className={`chip ${dark ? 'border-card/25 text-card/80' : 'border-line text-muted'}`}>{i}</span>
        ))}
      </div>
    </div>
  );
};

const Connector = () => (
  <div className="relative mx-auto h-8 w-px bg-line" aria-hidden="true">
    <span className="pulse-dot absolute -left-[3px] top-0 h-[7px] w-[7px] rounded-full bg-accent" />
  </div>
);

const Diagram = () => {
  const { t } = useSite();
  const d = t.hero.diagram;
  return (
    <div className="rise-3 relative min-w-0">
      <div className="absolute -inset-3 -z-10 rounded-3xl border border-dashed border-line" aria-hidden="true" />
      <div className="rounded-2xl border border-line bg-paper p-4 shadow-[0_24px_60px_-30px_rgba(14,23,38,0.35)] sm:p-5">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{d.caption}</p>
        <Layer layer={d.layers[0]} />
        <Connector />
        <Layer layer={d.layers[1]} dark />
        <Connector />
        <Layer layer={d.layers[2]} />
      </div>
    </div>
  );
};

const Hero = () => {
  const { t } = useSite();
  return (
    <section id="top" className="overflow-x-clip border-b border-line">
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="min-w-0">
          <p className="eyebrow rise">{t.hero.eyebrow}</p>
          <h1 className="h-display rise mt-5 text-[clamp(1.9rem,10vw,2.6rem)] leading-[1.04] sm:text-6xl lg:text-[4.2rem]">{t.hero.title}</h1>
          <p className="rise-2 mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.body}</p>
          <div className="rise-2 mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">{t.ui.bookCall} <Arrow /></a>
            <a href="#work" className="btn-ghost">{t.ui.seeWork}</a>
          </div>
        </div>
        <Diagram />
      </div>
      <ProofStrip items={t.proof} />
    </section>
  );
};

// ---- home: services ----------------------------------------------------

const Dot = () => <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />;

const Services = () => {
  const { t } = useSite();
  const w = t.websites;
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="wrap">
        <SectionHead head={t.servicesHead} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {t.services.map((s) => (
            <article key={s.code} className="bg-card p-7 transition-colors duration-300 hover:bg-paper sm:p-9">
              <span className="font-mono text-xs text-accent">{s.code}</span>
              <h3 className="h-display mt-4 text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                {s.points.map((p) => <li key={p} className="flex gap-3 text-[15px]"><Dot />{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <article className="mt-5 grid gap-6 rounded-2xl border border-line bg-card p-7 transition-colors duration-300 hover:bg-paper sm:p-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="font-mono text-xs text-accent">{w.code}</span>
            <h3 className="h-display mt-4 text-2xl">{w.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{w.body}</p>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-4xl font-semibold tracking-tight">{w.stat.figure}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{w.stat.label}</span>
            </p>
          </div>
          <ul className="space-y-2 lg:border-l lg:border-line lg:pl-9">
            {w.points.map((p) => <li key={p} className="flex gap-3 text-[15px]"><Dot />{p}</li>)}
          </ul>
        </article>
        <a href={company.dentalPath} className="group mt-5 flex flex-col gap-3 rounded-2xl bg-ink p-6 text-card transition-colors hover:bg-[#16223a] sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <span className="font-display text-xl font-semibold tracking-tight">{t.dentalBanner.text}</span>
          <span className="flex items-center gap-2 text-[15px] font-medium text-accent">{t.dentalBanner.cta} <Arrow /></span>
        </a>
      </div>
    </section>
  );
};

// ---- home: calculator --------------------------------------------------

const Slider = ({ label, value, onChange, min, max, step, display }) => (
  <label className="block">
    <span className="flex items-baseline justify-between gap-4">
      <span className="text-[15px] font-medium">{label}</span>
      <span className="font-display text-2xl font-semibold tracking-tight">{display}</span>
    </span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
      className="mt-3 w-full cursor-pointer accent-accent" />
  </label>
);

const Calculator = () => {
  const { t, lang } = useSite();
  const c = t.calculator;
  const [staff, setStaff] = useState(4);
  const [minutes, setMinutes] = useState(30);
  const [wage, setWage] = useState(25);
  const hours = Math.round((staff * minutes * 250) / 60);
  const cost = hours * wage;
  const locale = lang === 'es' ? 'es-US' : 'en-US';
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const number = new Intl.NumberFormat(locale);
  return (
    <section id="calculator" className="border-y border-line bg-card py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead head={c} />
          <div className="mt-10 space-y-7">
            <Slider label={c.staff} value={staff} onChange={setStaff} min={1} max={40} step={1} display={staff} />
            <Slider label={c.minutes} value={minutes} onChange={setMinutes} min={5} max={180} step={5} display={minutes} />
            <Slider label={c.wage} value={wage} onChange={setWage} min={15} max={80} step={1} display={money.format(wage)} />
          </div>
        </div>
        <div className="rounded-3xl bg-ink p-8 text-card sm:p-11" aria-live="polite">
          <p className="font-display text-6xl font-semibold tracking-tight sm:text-7xl">{money.format(cost)}</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-card/60">{c.perYear}</p>
          <p className="mt-8 border-t border-card/15 pt-6 text-lg">
            <span className="font-display text-3xl font-semibold tracking-tight">{number.format(hours)}</span>{' '}
            <span className="text-card/70">{c.hours}</span>
          </p>
          <a href="#contact" className="btn-primary mt-8">{c.cta} <Arrow /></a>
          <p className="mt-6 text-sm text-card/50">{c.note}</p>
        </div>
      </div>
    </section>
  );
};

// ---- work --------------------------------------------------------------

const Story = ({ w }) => {
  const { t } = useSite();
  return (
    <dl className="space-y-5">
      {[[t.ui.problem, w.problem], [t.ui.built, w.built]].map(([k, v]) => (
        <div key={k}>
          <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-card/50">{k}</dt>
          <dd className="mt-2 text-[15px] leading-relaxed text-card/80">{v}</dd>
        </div>
      ))}
      <div className="border-l-2 border-accent pl-4">
        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{t.ui.result}</dt>
        <dd className="mt-2 text-[15px] font-medium leading-relaxed text-card">{w.result}</dd>
      </div>
    </dl>
  );
};

const Work = ({ head, items }) => {
  const { t } = useSite();
  const [lead, ...rest] = items;
  return (
    <section id="work" className="bg-ink py-20 text-card lg:py-28">
      <div className="wrap">
        <SectionHead light head={head} />

        {/* the lead project gets the full width and its numbers up front */}
        <article className="mt-12 overflow-hidden rounded-3xl bg-card text-ink">
          <div className="grid lg:grid-cols-[1fr_1fr]">
            <div className="p-7 sm:p-10">
              <span className="font-mono text-xs text-accent">01 / {lead.tag}</span>
              <h3 className="h-display mt-4 text-3xl leading-[1.08] sm:text-[2.6rem]">{lead.title}</h3>
              <p className="mt-3 text-sm text-muted">{lead.client}</p>
              <dl className="mt-8 space-y-5">
                {[[t.ui.problem, lead.problem], [t.ui.built, lead.built], [t.ui.result, lead.result]].map(([k, v], n) => (
                  <div key={k} className={n === 2 ? 'border-l-2 border-accent pl-4' : ''}>
                    <dt className={`font-mono text-[10px] uppercase tracking-[0.18em] ${n === 2 ? 'text-accent' : 'text-muted'}`}>{k}</dt>
                    <dd className={`mt-2 text-[15px] leading-relaxed ${n === 2 ? 'font-medium' : 'text-ink/80'}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8"><Chips items={lead.stack} /></div>
            </div>
            <dl className="grid grid-cols-2 gap-px bg-line">
              {lead.metrics.map((m) => (
                <div key={m.label} className="flex min-w-0 flex-col justify-end bg-paper p-4 sm:p-9">
                  <dt className="font-display text-[clamp(1.3rem,6.6vw,1.7rem)] font-semibold tracking-tight sm:text-5xl lg:text-[2.6rem] xl:text-[3.4rem]">{m.figure}</dt>
                  <dd className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          {lead.tenancy && (
            <div className="border-t border-line bg-card p-7 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{lead.tenancy.title}</p>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto_1fr_1fr] lg:items-stretch">
                <div className="rounded-xl bg-ink p-5 text-card">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-card/60">{lead.tenancy.shared.label}</p>
                  <ul className="mt-3 space-y-1.5">
                    {lead.tenancy.shared.items.map((i) => <li key={i} className="font-display text-lg font-semibold tracking-tight">{i}</li>)}
                  </ul>
                </div>
                <div className="hidden items-center text-accent lg:flex" aria-hidden="true"><Arrow /></div>
                {lead.tenancy.tenants.map((tn) => (
                  <div key={tn.label} className="rounded-xl border border-line bg-paper p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{tn.label}</p>
                    <ul className="mt-3 space-y-1.5">
                      {tn.items.map((i) => <li key={i} className="text-[15px] font-medium">{i}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[15px] text-muted">{lead.tenancy.note}</p>
            </div>
          )}
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((w, i) => (
            <article key={w.title} className="flex flex-col rounded-3xl border border-card/15 bg-card/[0.04] p-7 transition-colors duration-300 hover:border-card/35 sm:p-9 md:last:odd:col-span-2">
              <span className="font-mono text-xs text-accent">{String(i + 2).padStart(2, '0')} / {w.tag}</span>
              <div className="mt-6 border-b border-card/15 pb-6">
                <p className="font-display text-4xl font-semibold tracking-tight text-card sm:text-[2.6rem]">{w.metrics[0].figure}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-card/55">{w.metrics[0].label}</p>
              </div>
              <h3 className="h-display mt-6 text-2xl leading-tight">{w.title}</h3>
              <p className="mt-2 text-sm text-card/55">{w.client}</p>
              <div className="mt-6 flex-1"><Story w={w} /></div>
              <div className="mt-7"><Chips dark items={w.stack} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---- home: engineering, approach, promise, about ------------------------

const Engineering = () => {
  const { t } = useSite();
  const e = t.engineering;
  return (
    <section id="engineering" className="border-b border-line bg-card py-20 lg:py-28">
      <div className="wrap">
        <SectionHead head={e} />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {e.items.map((it, i) => (
            <div key={it.title}>
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h-display mt-2 text-lg">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {t.stackGroups.map((g) => (
            <div key={g.label} className="bg-paper p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{g.label}</p>
              <ul className="mt-4 space-y-2">
                {g.items.map((i) => <li key={i} className="text-[15px] font-medium">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const { t } = useSite();
  return (
    <section id="approach" className="py-20 lg:py-28">
      <div className="wrap">
        <SectionHead head={t.approachHead} />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.approach.map((a, i) => (
            <li key={a.title} className="border-t-2 border-ink pt-5">
              <span className="font-mono text-xs text-accent">{t.ui.step} {i + 1}</span>
              <h3 className="h-display mt-3 text-xl">{a.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{a.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const GoLivePromise = () => {
  const { t } = useSite();
  const p = t.promise;
  return (
    <section id="promise" className="bg-accentDark py-20 text-card lg:py-28">
      <div className="wrap">
        <SectionHead light="accent" head={p} />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-card/25 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((it, i) => (
            <li key={it.title} className="bg-accentDark p-7">
              <span className="font-display text-5xl font-semibold tracking-tight text-card/35">{i + 1}</span>
              <h3 className="h-display mt-4 text-xl">{it.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-card/85">{it.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const About = () => {
  const { t } = useSite();
  const a = t.about;
  return (
    <section id="about" className="border-b border-line bg-card py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="h-display mt-4 text-4xl leading-[1.08] sm:text-5xl">{a.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {a.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <div>
          <div className="mb-6 flex items-center gap-5">
            <img src={portrait} alt="Hugo Alvarado" width="112" height="112" className="h-28 w-28 rounded-full border border-line bg-paper object-cover" />
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">Hugo Alvarado</p>
              <p className="mt-1 text-[15px] text-muted">{a.role}</p>
            </div>
          </div>
          <dl className="divide-y divide-line rounded-2xl border border-line bg-paper">
            {a.facts.map((f) => (
              <div key={f.label} className="p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{f.label}</dt>
                <dd className="mt-1.5 text-[15px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

// ---- shared: faq, contact, footer --------------------------------------

const Faq = ({ head, items }) => (
  <section id="faq" className="py-20 lg:py-28">
    <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <SectionHead head={head} />
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold tracking-tight">
              {f.q}
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Contact = ({ copy }) => {
  const { t } = useSite();
  return (
    <section id="contact" className="bg-ink py-20 text-card lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="h-display mt-4 text-4xl leading-[1.08] sm:text-5xl">{copy.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-card/70">{copy.body}</p>
          <p className="mt-8 text-[15px] text-card/60">{t.ui.orWrite}</p>
          <a href={`mailto:${company.email}`} className="font-display text-xl font-semibold underline decoration-accent decoration-2 underline-offset-4">{company.email}</a>
        </div>
        <form method="POST" action={company.formAction} className="rounded-2xl bg-paper p-6 text-ink sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">{t.ui.name}
              <input className="field mt-1.5" type="text" name="name" autoComplete="name" required />
            </label>
            <label className="block text-sm font-medium">{t.ui.companyField}
              <input className="field mt-1.5" type="text" name="company" autoComplete="organization" />
            </label>
          </div>
          <label className="mt-4 block text-sm font-medium">{t.ui.email}
            <input className="field mt-1.5" type="email" name="email" autoComplete="email" required />
          </label>
          <label className="mt-4 block text-sm font-medium">{t.ui.message}
            <textarea className="field mt-1.5 resize-none" name="message" rows="5" required />
          </label>
          <button type="submit" className="btn-primary mt-6 w-full">{t.ui.send} <Arrow /></button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useSite();
  return (
    <footer className="border-t border-card/10 bg-ink py-10 text-card">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Mark light />
          <p className="mt-3 text-sm text-card/55">{t.ui.tagline}</p>
          <p className="mt-2 text-xs text-card/35">{t.ui.trademark}</p>
          <p className="mt-1 text-xs text-card/35"><a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-card/70">{t.ui.iconCredit}</a></p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-card/70">
          <a href={company.dentalPath} className="hover:text-card">{t.ui.openDentalLink}</a>
          <a href={company.linkedin} target="_blank" rel="noreferrer" className="hover:text-card">LinkedIn</a>
          <a href={company.github} target="_blank" rel="noreferrer" className="hover:text-card">GitHub</a>
          <span className="text-card/40">© {new Date().getFullYear()} {company.name}</span>
        </div>
      </div>
    </footer>
  );
};

// ---- the Open Dental page ----------------------------------------------

const DentalPage = () => {
  const { t } = useSite();
  const d = t.dental;
  return (
    <main>
      <section className="border-b border-line">
        <div className="wrap py-16 lg:py-24">
          <a href="/" className="font-mono text-xs text-muted hover:text-ink">← {t.ui.backHome}</a>
          <p className="eyebrow rise mt-8">{d.eyebrow}</p>
          <h1 className="h-display rise mt-5 max-w-4xl text-[clamp(1.8rem,9.5vw,2.4rem)] leading-[1.05] sm:text-6xl">{d.title}</h1>
          <p className="rise-2 mt-6 max-w-2xl text-lg leading-relaxed text-muted">{d.body}</p>
          <div className="rise-2 mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">{t.ui.bookCall} <Arrow /></a>
            <a href="#work" className="btn-ghost">{t.ui.seeWork}</a>
          </div>
        </div>
        <ProofStrip items={d.proof} />
      </section>
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <SectionHead head={d.servicesHead} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((s, i) => (
              <article key={s.title} className="bg-card p-7 transition-colors duration-300 hover:bg-paper">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h-display mt-3 text-xl">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Work head={d.workHead} items={t.work.filter((w) => w.dental)} />
      <GoLivePromise />
      <Faq head={d.faqHead} items={d.faq} />
      <Contact copy={d.contact} />
    </main>
  );
};

const HomePage = () => {
  const { t } = useSite();
  return (
    <main>
      <Hero />
      <Services />
      <Calculator />
      <Work head={t.workHead} items={t.work} />
      <Engineering />
      <Approach />
      <GoLivePromise />
      <About />
      <Faq head={t.faqHead} items={t.faq} />
      <Contact copy={t.contact} />
    </main>
  );
};

// ---- back to top --------------------------------------------------------

const BackToTop = () => {
  const { t } = useSite();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  const toTop = () => {
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  };
  return (
    <button type="button" onClick={toTop} aria-label={t.ui.backToTop} title={t.ui.backToTop}
      className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border-2 border-card/80 bg-ink text-card shadow-[0_10px_30px_-8px_rgba(14,23,38,0.6)] transition-colors hover:bg-accent sm:bottom-7 sm:right-7">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
};

// ---- the site ----------------------------------------------------------

const Site = () => {
  const [lang, setLangState] = useState(readLang);
  const dental = isDentalPage();
  const t = languages[lang];

  const setLang = (next) => {
    setLangState(next);
    try { window.localStorage.setItem('lang', next); } catch (e) { /* not saved; still switches for this visit */ }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dental ? t.dental.metaTitle : `${company.name} | ${t.ui.tagline}`;
  }, [lang, dental, t]);

  return (
    <Ctx.Provider value={{ t, lang, setLang, dental, home: dental ? '/' : '' }}>
      <Nav />
      {dental ? <DentalPage /> : <HomePage />}
      <Footer />
      <BackToTop />
    </Ctx.Provider>
  );
};

export default Site;

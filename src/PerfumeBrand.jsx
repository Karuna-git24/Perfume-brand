import React, { useEffect, useMemo, useRef, useState } from 'react';


const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const PYRAMID = [
  {
    num: '01',
    note: 'top',
    title: 'Top',
    notes: 'Bergamot · Pink pepper · Blackcurrant bud',
    time: '0–15 min',
    width: '85%',
  },
  {
    num: '02',
    note: 'heart',
    title: 'Heart',
    notes: 'Night jasmine · Iris root · Smoked vetiver',
    time: '15 min – 3 hrs',
    width: '65%',
  },
  {
    num: '03',
    note: 'base',
    title: 'Base',
    notes: 'Amber · Labdanum · Cashmeran · Dark musk',
    time: '3+ hrs',
    width: '95%',
  },
];

const NOTE_COLORS = {
  citrus: [201, 161, 74], // gold
  floral: [138, 46, 68], // wine
  amber: [107, 74, 44], // amber
};

const DESCRIPTORS = {
  citrus: 'A bright, citrus-forward accord — sharp at first, settling into warmth.',
  floral: 'A floral heart leads here, soft and slightly green underneath.',
  amber: 'Deep and resinous — an amber composition worn close to the skin.',
};

const DETAILS = [
  ['Concentration', 'Eau de Parfum, 20%'],
  ['Longevity', '8–10 hours on skin'],
  ['Sillage', 'Moderate, intensifying at the base'],
  ['Volume', '50ml / 1.7 fl oz'],
  ['Composed in', 'Grasse, France'],
];

const NAV_LINKS = [
  { href: '#story', label: 'The Idea' },
  { href: '#pyramid', label: 'The Pyramid' },
  { href: '#blend', label: 'Build a Blend' },
  { href: '#details', label: 'Details' },
];

/** Scroll-triggered reveal, equivalent to the original IntersectionObserver script. */
function useScrollReveal(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [containerRef]);
}

/** Injects the Google Fonts <link> tags on mount, removes them on unmount. */
function useGoogleFonts(href) {
  useEffect(() => {
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = href;

    document.head.append(preconnect1, preconnect2, stylesheet);

    return () => {
      [preconnect1, preconnect2, stylesheet].forEach((el) => el.remove());
    };
  }, [href]);
}

export default function Microsite() {
  const containerRef = useRef(null);
  useScrollReveal(containerRef);
  useGoogleFonts(FONT_HREF);

  const [sliders, setSliders] = useState({ citrus: 50, floral: 50, amber: 50 });

  const handleSliderChange = (key) => (e) => {
    const value = Number(e.target.value);
    setSliders((prev) => ({ ...prev, [key]: value }));
  };

  const { swatchBackground, blendDescription } = useMemo(() => {
    const { citrus: c, floral: f, amber: a } = sliders;
    const total = c + f + a || 1;

    const rgb = [0, 0, 0];
    [
      ['citrus', c],
      ['floral', f],
      ['amber', a],
    ].forEach(([key, weight]) => {
      const [r, g, b] = NOTE_COLORS[key];
      const w = weight / total;
      rgb[0] += r * w;
      rgb[1] += g * w;
      rgb[2] += b * w;
    });
    const [r, g, b] = rgb.map(Math.round);

    const dominant = [
      ['citrus', c],
      ['floral', f],
      ['amber', a],
    ].sort((x, y) => y[1] - x[1])[0][0];

    const blendDescription =
      Math.abs(c - f) < 10 && Math.abs(f - a) < 10
        ? 'A balanced accord, equal parts bright and warm.'
        : DESCRIPTORS[dominant];

    return {
      swatchBackground: `radial-gradient(circle at 35% 30%, rgb(${r},${g},${b}), var(--ink) 75%)`,
      blendDescription,
    };
  }, [sliders]);

  return (
    <div ref={containerRef}>
      <style>{`
  :root{
    --ink: #1B1620;
    --ink-2: #241D2B;
    --ink-3: #2C2433;
    --parchment: #EFE7DC;
    --gold: #C9A14A;
    --wine: #8A2E44;
    --amber: #6B4A2C;
    --smoke: #9A8FA0;
    --text-warm: #F2EBDD;
    --text-dim: #BEB3C4;

    --display: 'Fraunces', serif;
    --body: 'Manrope', sans-serif;
    --mono: 'Space Mono', monospace;

    --gap: clamp(1.25rem, 3vw, 2.5rem);
  }

  *{ box-sizing: border-box; margin: 0; padding: 0; }

  html{ scroll-behavior: smooth; }

  body{
    background: var(--ink);
    color: var(--text-warm);
    font-family: var(--body);
    line-height: 1.6;
    overflow-x: hidden;
  }

  a{ color: inherit; }

  img, svg{ display: block; max-width: 100%; }

  ::selection{ background: var(--gold); color: var(--ink); }

  :focus-visible{
    outline: 2px solid var(--gold);
    outline-offset: 4px;
  }

  .wrap{
    max-width: 1180px;
    margin: 0 auto;
    padding-inline: clamp(1.25rem, 5vw, 3rem);
  }

  .eyebrow{
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold);
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .eyebrow::before{
    content: '';
    width: 28px;
    height: 1px;
    background: var(--gold);
  }

  /* ---------- NAV ---------- */
  .nav{
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.4rem clamp(1.25rem, 5vw, 3rem);
    backdrop-filter: blur(10px);
    background: linear-gradient(to bottom, rgba(27,22,32,0.85), rgba(27,22,32,0));
  }
  .nav__mark{
    font-family: var(--display);
    font-weight: 500;
    font-size: 1.25rem;
    letter-spacing: 0.08em;
  }
  .nav__links{
    display: flex;
    gap: clamp(1rem, 2vw, 2.2rem);
    list-style: none;
    font-size: 0.85rem;
    color: var(--text-dim);
  }
  .nav__links a{
    text-decoration: none;
    transition: color 0.25s ease;
  }
  .nav__links a:hover{ color: var(--gold); }
  .nav__cta{
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border: 1px solid var(--gold);
    color: var(--gold);
    padding: 0.6em 1.1em;
    border-radius: 999px;
    text-decoration: none;
    transition: background 0.25s ease, color 0.25s ease;
    white-space: nowrap;
  }
  .nav__cta:hover{ background: var(--gold); color: var(--ink); }

  @media (max-width: 720px){
    .nav__links{ display: none; }
  }

  /* ---------- HERO ---------- */
  .hero{
    position: relative;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-top: 6rem;
    overflow: hidden;
  }

  .ambient{
    position: absolute;
    inset: -10%;
    z-index: 0;
    pointer-events: none;
  }
  .ambient span{
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.45;
    animation: drift 22s ease-in-out infinite;
  }
  .ambient span:nth-child(1){
    width: 38vw; height: 38vw;
    background: radial-gradient(circle, var(--gold), transparent 70%);
    top: 8%; left: 4%;
    animation-delay: 0s;
  }
  .ambient span:nth-child(2){
    width: 30vw; height: 30vw;
    background: radial-gradient(circle, var(--wine), transparent 70%);
    top: 40%; left: 55%;
    animation-delay: -7s;
  }
  .ambient span:nth-child(3){
    width: 26vw; height: 26vw;
    background: radial-gradient(circle, var(--amber), transparent 70%);
    bottom: 4%; left: 25%;
    animation-delay: -14s;
  }
  @keyframes drift{
    0%, 100%{ transform: translate(0,0) scale(1); }
    33%{ transform: translate(4%, -6%) scale(1.08); }
    66%{ transform: translate(-5%, 4%) scale(0.95); }
  }

  .hero__inner{
    position: relative;
    z-index: 1;
    max-width: 820px;
  }
  .hero h1{
    font-family: var(--display);
    font-weight: 500;
    font-style: italic;
    font-size: clamp(2.2rem, 5.4vw, 4.1rem);
    line-height: 1.12;
    margin: 1.1rem 0 1.4rem;
    letter-spacing: -0.01em;
  }
  .hero p{
    font-size: clamp(1rem, 1.6vw, 1.15rem);
    color: var(--text-dim);
    max-width: 46ch;
    margin-bottom: 2.4rem;
  }
  .hero__actions{
    display: flex;
    align-items: center;
    gap: 1.6rem;
    flex-wrap: wrap;
  }
  .btn-primary{
    font-family: var(--mono);
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: var(--gold);
    color: var(--ink);
    padding: 0.95em 1.7em;
    border-radius: 999px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .btn-primary:hover{
    transform: translateY(-2px);
    box-shadow: 0 12px 24px -8px rgba(201,161,74,0.5);
  }
  .scroll-hint{
    font-family: var(--mono);
    font-size: 0.78rem;
    color: var(--text-dim);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
  }
  .scroll-hint span{
    display: inline-block;
    animation: bob 1.8s ease-in-out infinite;
  }
  @keyframes bob{
    0%, 100%{ transform: translateY(0); }
    50%{ transform: translateY(4px); }
  }

  /* ---------- REVEAL ---------- */
  .reveal{
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .reveal.is-visible{
    opacity: 1;
    transform: translateY(0);
  }

  /* ---------- SECTION SHARED ---------- */
  section{ padding: clamp(4rem, 10vw, 8rem) 0; }
  .section-head{ margin-bottom: clamp(2rem, 5vw, 3.5rem); max-width: 640px; }
  .section-head h2{
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(1.7rem, 3.4vw, 2.5rem);
    margin-top: 0.8rem;
    line-height: 1.2;
  }

  /* ---------- STORY ---------- */
  .story{ background: var(--ink-2); }
  .story__grid{
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: clamp(2rem, 6vw, 5rem);
    align-items: start;
  }
  .story__grid p{
    color: var(--text-dim);
    margin-bottom: 1.2rem;
    max-width: 52ch;
  }
  .story__grid p:last-child{ margin-bottom: 0; }
  .pull{
    font-family: var(--display);
    font-style: italic;
    font-weight: 400;
    font-size: clamp(1.3rem, 2.6vw, 1.9rem);
    line-height: 1.4;
    color: var(--parchment);
    border-left: 2px solid var(--gold);
    padding-left: 1.5rem;
  }
  @media (max-width: 800px){
    .story__grid{ grid-template-columns: 1fr; }
  }

  /* ---------- PYRAMID ---------- */
  .pyramid__row{
    display: grid;
    grid-template-columns: 64px 1.3fr 1.4fr 90px;
    align-items: center;
    gap: clamp(1rem, 3vw, 2rem);
    padding: 1.8rem 0;
    border-top: 1px solid rgba(242,235,221,0.12);
    position: relative;
  }
  .pyramid__row:last-child{ border-bottom: 1px solid rgba(242,235,221,0.12); }

  .pyramid__num{
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--smoke);
  }
  .pyramid__bloom{
    width: 14px; height: 14px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 0.7em;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
    vertical-align: middle;
  }
  .pyramid__row[data-note="top"] .pyramid__bloom{ background: var(--gold); }
  .pyramid__row[data-note="heart"] .pyramid__bloom{ background: var(--wine); }
  .pyramid__row[data-note="base"] .pyramid__bloom{ background: var(--amber); }

  .pyramid__row:hover .pyramid__bloom,
  .pyramid__row:focus-within .pyramid__bloom{
    transform: scale(2.4);
  }
  .pyramid__row[data-note="top"]:hover .pyramid__bloom{ box-shadow: 0 0 28px 6px rgba(201,161,74,0.5); }
  .pyramid__row[data-note="heart"]:hover .pyramid__bloom{ box-shadow: 0 0 28px 6px rgba(138,46,68,0.5); }
  .pyramid__row[data-note="base"]:hover .pyramid__bloom{ box-shadow: 0 0 28px 6px rgba(107,74,44,0.5); }

  .pyramid__title{
    font-family: var(--display);
    font-size: clamp(1.05rem, 1.8vw, 1.3rem);
    font-style: italic;
  }
  .pyramid__notes{
    font-size: 0.92rem;
    color: var(--text-dim);
  }
  .pyramid__time{
    font-family: var(--mono);
    font-size: 0.72rem;
    color: var(--smoke);
    text-align: right;
    white-space: nowrap;
  }

  .pyramid__bar-track{
    grid-column: 1 / -1;
    height: 2px;
    background: rgba(242,235,221,0.1);
    margin-top: 1.1rem;
    position: relative;
  }
  .pyramid__bar-fill{
    position: absolute;
    inset: 0;
    width: 0%;
    transition: width 1.2s cubic-bezier(.2,.8,.2,1);
  }
  .pyramid__row[data-note="top"] .pyramid__bar-fill{ background: var(--gold); }
  .pyramid__row[data-note="heart"] .pyramid__bar-fill{ background: var(--wine); }
  .pyramid__row[data-note="base"] .pyramid__bar-fill{ background: var(--amber); }
  .pyramid__row.is-visible .pyramid__bar-fill{ width: var(--target-width); }

  @media (max-width: 720px){
    .pyramid__row{
      grid-template-columns: 32px 1fr;
      row-gap: 0.4rem;
    }
    .pyramid__notes, .pyramid__time{ grid-column: 2 / 3; text-align: left; }
  }

  /* ---------- BLEND ---------- */
  .blend{ background: var(--ink-2); }
  .blend__grid{
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: clamp(2.5rem, 6vw, 5rem);
    align-items: center;
  }
  .slider-row{ margin-bottom: 1.8rem; }
  .slider-row:last-child{ margin-bottom: 0; }
  .slider-row__label{
    display: flex;
    justify-content: space-between;
    font-family: var(--mono);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--text-dim);
    margin-bottom: 0.7rem;
  }
  .slider-row__label .val{ color: var(--text-warm); }

  input[type="range"]{
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 2px;
    background: rgba(242,235,221,0.18);
    border-radius: 999px;
    outline-offset: 6px;
  }
  input[type="range"]::-webkit-slider-thumb{
    -webkit-appearance: none;
    width: 16px; height: 16px;
    border-radius: 50%;
    background: var(--swatch-color, var(--gold));
    border: 2px solid var(--ink);
    cursor: pointer;
    transition: transform 0.2s ease;
  }
  input[type="range"]::-webkit-slider-thumb:hover{ transform: scale(1.2); }
  input[type="range"]::-moz-range-thumb{
    width: 16px; height: 16px;
    border-radius: 50%;
    background: var(--swatch-color, var(--gold));
    border: 2px solid var(--ink);
    cursor: pointer;
  }
  #slider-citrus{ --swatch-color: var(--gold); }
  #slider-floral{ --swatch-color: var(--wine); }
  #slider-amber{ --swatch-color: var(--amber); }

  .blend__visual{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.4rem;
  }
  .blend__swatch{
    width: 200px; height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, var(--gold), var(--ink) 75%);
    transition: background 0.4s ease;
    box-shadow: 0 30px 60px -20px rgba(0,0,0,0.6);
  }
  .blend__desc{
    font-family: var(--display);
    font-style: italic;
    text-align: center;
    color: var(--parchment);
    font-size: 1.05rem;
    min-height: 3em;
    max-width: 30ch;
  }
  @media (max-width: 800px){
    .blend__grid{ grid-template-columns: 1fr; }
    .blend__visual{ order: -1; }
  }

  /* ---------- DETAILS ---------- */
  .details table{
    width: 100%;
    border-collapse: collapse;
    font-family: var(--mono);
    font-size: 0.88rem;
  }
  .details tr{ border-top: 1px solid rgba(242,235,221,0.12); }
  .details tr:last-child{ border-bottom: 1px solid rgba(242,235,221,0.12); }
  .details td{ padding: 1.1rem 0; }
  .details td:first-child{ color: var(--text-dim); width: 40%; }
  .details td:last-child{ color: var(--text-warm); }

  /* ---------- FOOTER ---------- */
  .footer{
    background: var(--ink-3);
    padding-top: clamp(4rem, 10vw, 7rem);
  }
  .footer__mark{
    font-family: var(--display);
    font-style: italic;
    font-weight: 500;
    font-size: clamp(2.8rem, 9vw, 6rem);
    line-height: 1;
    color: var(--parchment);
  }
  .footer__row{
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: clamp(2rem, 6vw, 3.5rem);
    padding-bottom: 2.4rem;
    border-top: 1px solid rgba(242,235,221,0.12);
    padding-top: 1.6rem;
    font-size: 0.82rem;
    color: var(--text-dim);
  }
  .footer__links{
    display: flex;
    gap: 1.6rem;
    list-style: none;
  }
  .footer__links a{ text-decoration: none; }
  .footer__links a:hover{ color: var(--gold); }

  @media (prefers-reduced-motion: reduce){
    *{ animation: none !important; transition: none !important; }
    .reveal{ opacity: 1; transform: none; }
  }
      `}</style>

      <nav className="nav">
        <div className="nav__mark">VESPER</div>
        <ul className="nav__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href="#details" className="nav__cta">
          Acquire — 50ml
        </a>
      </nav>

      <header className="hero">
        <div className="ambient" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="wrap hero__inner">
          <p className="eyebrow">Atelier Vesper — No. IV</p>
          <h1>
            Perfume is the one art
            <br />
            you wear and never see.
          </h1>
          <p>
            Noctis is a night-blooming amber composition built around a single tension: blackcurrant bud against
            smoked vetiver — a greenhouse after the lights go out.
          </p>
          <div className="hero__actions">
            <a href="#pyramid" className="btn-primary">
              Explore the pyramid
            </a>
            <a href="#story" className="scroll-hint">
              Read the idea <span>↓</span>
            </a>
          </div>
        </div>
      </header>

      <section className="story" id="story">
        <div className="wrap story__grid">
          <div className="reveal">
            <p className="eyebrow">The idea</p>
            <h2
              style={{
                fontFamily: 'var(--display)',
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 'clamp(1.5rem,3vw,2rem)',
                margin: '0.9rem 0 1.6rem',
              }}
            >
              Composed for the hour after the house goes quiet.
            </h2>
            <p>
              Most amber compositions reach for warmth immediately — vanilla, tonka, a soft landing. Noctis
              withholds it. The opening is sharp and green, almost unfriendly, before the amber arrives underneath
              like a second thought.
            </p>
            <p>
              It was composed in Grasse over fourteen months and forty-one trial accords, most of which were thrown
              out for being too easy to like.
            </p>
          </div>
          <div className="reveal">
            <p className="pull">
              “The best compositions don’t announce themselves. They’re noticed the way a room’s temperature is
              noticed — only once it changes.”
            </p>
          </div>
        </div>
      </section>

      <section id="pyramid">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">How it unfolds</p>
            <h2>Three movements, worn in sequence.</h2>
          </div>

          <div className="pyramid">
            {PYRAMID.map((row) => (
              <div
                key={row.note}
                className="pyramid__row reveal"
                data-note={row.note}
                style={{ '--target-width': row.width }}
                tabIndex={0}
              >
                <span className="pyramid__num">{row.num}</span>
                <span className="pyramid__title">
                  <span className="pyramid__bloom"></span>
                  {row.title}
                </span>
                <span className="pyramid__notes">{row.notes}</span>
                <span className="pyramid__time">{row.time}</span>
                <div className="pyramid__bar-track">
                  <div className="pyramid__bar-fill"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blend" id="blend">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Make it yours</p>
            <h2>Tune your own accord.</h2>
          </div>
          <div className="blend__grid reveal">
            <div>
              <div className="slider-row">
                <div className="slider-row__label">
                  <span>Citrus</span>
                  <span className="val">{sliders.citrus}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliders.citrus}
                  onChange={handleSliderChange('citrus')}
                  style={{ '--swatch-color': 'var(--gold)' }}
                />
              </div>
              <div className="slider-row">
                <div className="slider-row__label">
                  <span>Floral</span>
                  <span className="val">{sliders.floral}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliders.floral}
                  onChange={handleSliderChange('floral')}
                  style={{ '--swatch-color': 'var(--wine)' }}
                />
              </div>
              <div className="slider-row">
                <div className="slider-row__label">
                  <span>Amber</span>
                  <span className="val">{sliders.amber}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliders.amber}
                  onChange={handleSliderChange('amber')}
                  style={{ '--swatch-color': 'var(--amber)' }}
                />
              </div>
            </div>
            <div className="blend__visual">
              <div className="blend__swatch" style={{ background: swatchBackground }}></div>
              <p className="blend__desc">{blendDescription}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="details">
        <div className="wrap details">
          <div className="section-head reveal">
            <p className="eyebrow">Details</p>
            <h2>The specifics.</h2>
          </div>
          <table className="reveal">
            <tbody>
              {DETAILS.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__mark reveal">VESPER</div>
          <div className="footer__row">
            <span>© Atelier Vesper. A concept composition.</span>
            <ul className="footer__links">
              <li>
                <a href="#story">The Idea</a>
              </li>
              <li>
                <a href="#pyramid">Pyramid</a>
              </li>
              <li>
                <a href="#blend">Blend</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { HOME, SERVICES, ROOMS, EAT, MENU, DRINKS, SPA, SPAMENU, rp } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { load, still } from '@/lib/gl';
import Cloth from './Cloth';
import Dialog from './Dialog';

export function Resort({ go }) {
  const [k, setK] = useState(0), [open, setOpen] = useState(false);
  const word = (i) => <button type="button" className="word" aria-pressed={k === i} onClick={() => setK(i)} {...onTouch(() => setK(i))}>{HOME[i].id}</button>;
  return (
    <section id="resort" className="sec resort"><div className="in two">
      <div className="text">
        <h2><span>Laid out like an Indonesian home</span></h2>
        <p>Kanvaz opened in 2019 as an elegant colonial mansion with high ceilings. Like a typical Indonesian house, it has a <span className="nb">{word(0)},</span> a <span className="nb">{word(1)},</span> a {word(2)} and a <span className="nb">{word(3)},</span> and then the rooms. Stone, wood and quiet colours run through every space, and local artists and artisans gave the walls their style. Outside, the beach, markets, boutiques and bars of Seminyak are a short walk away.</p>
        <div className="row"><button type="button" className="btn" onClick={() => go('Stay')}>Plan your stay</button><button type="button" className="btn line" onClick={() => setOpen(true)}>Getting around</button></div>
      </div>
      <div className="trio"><Cloth className="tall" img={HOME[k].img} alt={HOME[k].alt} corner={0} /><Cloth img="home-front" alt="Kanvaz Resort seen from the street" corner={1} /><Cloth img="home-welcome" alt="Three hosts greeting guests at reception" corner={3} /></div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Getting around"><dl className="list">{SERVICES.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></Dialog>
    </div></section>
  );
}

export function Rooms({ go }) {
  const [k, setK] = useState(2), [v, setV] = useState(0), [open, setOpen] = useState(false), r = ROOMS[k];
  const views = [`room-${r.id}`, `room-${r.id}-1`, `room-${r.id}-2`], pick = (i) => { if (i !== k) { setK(i); setV(0); } };
  return (
    <section id="rooms" className="sec rooms tint"><div className="in two">
      <div className="stage">
        <Cloth className="big" img={views[v]} alt={`${r.name} at Kanvaz Resort`} corner={2} />
        <div className="views">{views.map((s, i) => <button type="button" key={i} aria-label={`${r.name}, photo ${i + 1}`} aria-pressed={v === i} onClick={() => setV(i)} {...onTouch(() => setV(i))}><img src={`/img/${s}.webp`} alt="" loading="lazy" /></button>)}</div>
      </div>
      <div className="text">
        <h2><span>147 rooms, one long pool</span></h2>
        <div className="names" role="group" aria-label="Choose a room">{ROOMS.map((x, i) => <button type="button" key={x.id} aria-pressed={k === i} onClick={() => pick(i)} {...onTouch(() => pick(i))}><span>{x.name}</span><small>{x.size} m²</small></button>)}</div>
        <div className="same">{ROOMS.map((x, i) => <div key={x.id} data-on={k === i || undefined} aria-hidden={k !== i}><p>{x.text}</p><p className="facts">{x.floor}, {x.bed.toLowerCase()}, 2 adults</p></div>)}</div>
        <div className="row"><button type="button" className="btn" onClick={() => go('Stay', { room: r.name })}>Ask for today’s rate</button><button type="button" className="btn line" onClick={() => setOpen(true)}>What’s in the room</button></div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title={r.name}><p>{r.size} m², {r.floor}, {r.bed.toLowerCase()}, for 2 adults. Non-smoking. You can use the wellness club, the pool and the yoga lessons free of charge.</p><ul className="cols">{r.has.map((x) => <li key={x}>{x}</li>)}</ul></Dialog>
    </div></section>
  );
}

// The rooftop shade canopy is drawn across the photo on its wires, then gathered on the far side.
function Canopy({ img, alt }) {
  const root = useRef(null), [src, setSrc] = useState([img, alt]), busy = useRef(false), want = useRef(null), dir = useRef(1), now = useRef(img);
  want.current = [img, alt];
  useEffect(() => {
    const run = async () => {
      if (busy.current || !root.current || want.current[0] === now.current) return; busy.current = true;
      const next = want.current; try { await load(`/img/${next[0]}.webp`); } catch { /* show it anyway */ }
      if (!root.current) return;
      const swap = () => { now.current = next[0]; setSrc(next); };
      if (still()) { swap(); busy.current = false; return; }
      const on = root.current.querySelector('.folds'), f = [...on.children], n = f.length, s = { p: 0 }, d = dir.current;
      const put = () => {
        const c = s.p <= 1 ? s.p : 2 - s.p, far = s.p > 1, w = c < .004 ? 0 : .05 + .95 * c;
        f.forEach((e, i) => { const a = i / n * w, x = (d > 0) !== far ? a : 1 - w + a; e.style.transform = `translate3d(${(x * 100 * n).toFixed(2)}%,0,0) scaleX(${(w * 1.02).toFixed(4)})`; e.firstChild.style.opacity = 1 - c * .62; });
      };
      put(); on.style.visibility = 'visible';
      gsap.timeline({ onUpdate: put, onComplete: () => { on.style.visibility = ''; busy.current = false; dir.current *= -1; run(); } })
        .to(s, { p: 1, duration: .7, ease: 'power2.inOut' }).add(swap).to(s, { p: 2, duration: .8, ease: 'power2.inOut' }, '+=.1');
    };
    run();
  }, [img]);
  return <div className="canopy" ref={root}><Cloth plain img={src[0]} alt={src[1]} corner={1} /><div className="folds" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i}><b /></i>)}</div></div>;
}

export function Eat({ go }) {
  const [k, setK] = useState(0), [v, setV] = useState(0), [menu, setMenu] = useState(false), [tab, setTab] = useState('Breakfast'), [tower, setTower] = useState(false), [n, setN] = useState(3), [mix, setMix] = useState([]);
  const e = EAT[k], pick = (i) => { if (i !== k) { setK(i); setV(0); } };
  const toggle = (d) => setMix((m) => m.includes(d) ? m.filter((x) => x !== d) : m.length < n ? [...m, d] : m);
  return (
    <section id="eat" className="sec eat">
      <Canopy img={e.imgs[v]} alt={e.alts[v]} />
      <div className="panel text">
        <h2><span>Downstairs or up on the roof</span></h2>
        <div className="switch" role="group" aria-label="Choose a place to eat">{EAT.map((x, i) => <button type="button" key={x.id} aria-pressed={k === i} onClick={() => pick(i)} {...onTouch(() => pick(i))}>{x.name}</button>)}</div>
        <div className="same">{EAT.map((x, i) => <div key={x.id} data-on={k === i || undefined} aria-hidden={k !== i}><p>{x.text}</p><dl className="pair">{x.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>)}</div>
        <div className="chips" role="group" aria-label="Photos">{e.tabs.map((t, i) => <button type="button" key={t} aria-pressed={v === i} onClick={() => setV(i)} {...onTouch(() => setV(i))}>{t}</button>)}</div>
        <div className="row"><button type="button" className="btn" onClick={() => go('Table', { place: e.name })}>Book a table</button>{k === 0 ? <button type="button" className="btn line" onClick={() => setMenu(true)}>See the menu</button> : <button type="button" className="btn line" onClick={() => setTower(true)}>Cocktail Tower</button>}</div>
      </div>
      <Dialog open={menu} onClose={() => setMenu(false)} title="From The Terrace menu">
        <div className="chips">{Object.keys(MENU).map((m) => <button type="button" key={m} aria-pressed={tab === m} onClick={() => setTab(m)}>{m}</button>)}</div>
        <dl className="prices">{MENU[tab].map(([a, b, c]) => <div key={a}><dt>{a}<small>{b}</small></dt><dd>{rp(c)}</dd></div>)}</dl><p className="note">A selection from the full menu. Prices exclude 21% service and tax.</p>
      </Dialog>
      <Dialog open={tower} onClose={() => setTower(false)} title="Build a Cocktail Tower">
        <div className="chips">{[[3, 400], [6, 650]].map(([a, b]) => <button type="button" key={a} aria-pressed={n === a} onClick={() => { setN(a); setMix((m) => m.slice(0, a)); }}>{a} drinks, {rp(b)}</button>)}</div>
        <div className="glasses">{Array.from({ length: n }, (_, i) => <span key={i} data-on={mix[i] ? '' : undefined}>{mix[i] || 'Choose a drink'}</span>)}</div>
        <div className="chips" role="group" aria-label={`Drinks, ${mix.length} of ${n} chosen`}>{DRINKS.map((d) => <button type="button" key={d} aria-pressed={mix.includes(d)} disabled={!mix.includes(d) && mix.length >= n} onClick={() => toggle(d)}>{d}</button>)}</div>
        <p className="note">Prices exclude 21% service and tax.</p>
        <button type="button" className="btn" disabled={!mix.length} onClick={() => { setTower(false); go('Table', { place: 'Sky Reflection', tower: `Cocktail Tower for ${n}: ${mix.join(', ')}` }); }}>Add to my table</button>
      </Dialog>
    </section>
  );
}

export function Wellness({ go }) {
  const [open, setOpen] = useState(false), [tab, setTab] = useState('Body massage'), [flip, setFlip] = useState(-1);
  return (
    <section id="wellness" className="sec wellness tint"><div className="in">
      <div className="text top"><h2><span>The spa is on the roof</span></h2><p>Follow the bougainvillea path to Elemental Spa. Every product is natural, with Indonesian oils and home recipes.</p></div>
      <div className="cards">{SPA.map((s, i) => (
        <div className="card" key={s.name} data-flip={flip === i || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && setFlip(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && setFlip(-1)} onFocus={(e) => e.target.matches(':focus-visible') && setFlip(i)} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setFlip(-1)} onClick={(e) => { if (!e.target.closest('.btn') && e.nativeEvent.pointerType !== 'mouse') setFlip(flip === i ? -1 : i); }}>
          <div className="turn">
            <div className="front"><Cloth img={s.img} alt={s.alt} corner={i} /><div className="cap"><h3>{s.name}</h3><p>{s.line}</p></div></div>
            <div className="rear"><h3>{s.name}</h3><dl className="prices">{s.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{rp(b)}</dd></div>)}</dl><button type="button" className="btn" aria-label={`Book ${s.name.toLowerCase()}`} onClick={() => go('Spa', { treatment: s.name })}>Book this</button></div>
          </div>
        </div>))}</div>
      <div className="foot"><p>Spa 10 am to 10 pm. Beauty 10 am to 6 pm. Gym 7 am to 9 pm.</p><button type="button" className="btn line" onClick={() => setOpen(true)}>Full spa menu</button></div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Elemental Spa menu"><div className="chips">{Object.keys(SPAMENU).map((m) => <button type="button" key={m} aria-pressed={tab === m} onClick={() => setTab(m)}>{m}</button>)}</div><dl className="prices">{SPAMENU[tab].map(([a, b, c]) => <div key={a}><dt>{a}<small>{b}</small></dt><dd>{c}</dd></div>)}</dl><p className="note">Prices in thousand rupiah. The yoga and healing rooms are open 8 am to 9 pm.</p></Dialog>
    </div></section>
  );
}

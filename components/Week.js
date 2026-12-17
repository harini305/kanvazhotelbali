'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEEK } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { still, load } from '@/lib/gl';
import { chairs } from '@/lib/chairs';
// Signature: pull a deckchair open and the rooftop screen shows that day.
export default function Week({ go }) {
  const root = useRef(null), cv = useRef(null), rail = useRef(null), api = useRef(null), drag = useRef(null), sel = useRef(4);
  const [k, setK] = useState(4), [show, setShow] = useState([4, 4]), [near, setNear] = useState(false), [gl, setGl] = useState(false);
  const choose = (i) => { sel.current = i; setK(i); api.current?.only(i); };
  useEffect(() => { if (!near) return; let on = true; load(`/img/${WEEK[k].img}.webp`).catch(() => {}).then(() => on && setShow((s) => s[0] === k ? s : [k, s[0]])); return () => { on = false; }; }, [k, near]);
  useEffect(() => {
    choose((new Date(Date.now() + 8 * 36e5).getUTCDay() + 6) % 7);
    const calm = still(), el = root.current; let ctx;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); setShow([sel.current, sel.current]); setNear(true);
      const r = rail.current, b = r.querySelectorAll('button')[sel.current]; r.scrollLeft = b.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2;
      if (!calm) { api.current = chairs(cv.current, 7, sel.current); setGl(!!api.current); }
    }, { rootMargin: '100% 0px' });
    io.observe(el);
    if (!calm) {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 12%', scrub: .4 } }).fromTo('.gold', { opacity: 1 }, { opacity: 0, ease: 'none' }, 0).fromTo('.lamps', { opacity: .1 }, { opacity: 1, ease: 'none' }, 0), root);
    }
    return () => { io.disconnect(); ctx?.revert(); api.current?.end(); api.current = null; };
  }, []);
  const down = (i) => (e) => { if (i === sel.current || e.pointerType === 'touch') return; drag.current = { i, x: e.clientX, y: e.clientY, v: 0 }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => { const d = drag.current; if (!d) return; d.v = Math.min(1, Math.hypot(e.clientX - d.x, e.clientY - d.y) / 110); api.current?.set(d.i, Math.round(d.v * 3) / 3); };
  const up = () => { const d = drag.current; drag.current = null; if (d && d.v > .05) { if (d.v > .5) choose(d.i); else api.current?.set(d.i, 0); } };
  const key = (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); const i = (sel.current + s + 7) % 7; choose(i); rail.current.querySelectorAll('button')[i].focus(); };
  const w = WEEK[k];
  return (
    <section id="week" className="sec week" ref={root}>
      <div className="gold" aria-hidden="true" />
      <svg className="lamps" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 6Q200 70 400 12T800 12T1200 6" fill="none" stroke="#F4F2EA" strokeOpacity=".45" strokeWidth="1.5" />{Array.from({ length: 25 }, (_, i) => { const x = i * 50, s = Math.floor(x / 400), f = (x % 400) / 400, y = s === 1 ? 12 - 4 * f * (1 - f) * 29 * .35 : 10 + 4 * f * (1 - f) * 29; return <circle key={i} cx={x} cy={y} r="3.6" fill="#FFE9A8" />; })}</svg>
      <div className="in two">
        <div className="text">
          <h2><span>Pull up a chair, any day</span></h2>
          <div className="same" aria-live="polite">{WEEK.map((x, i) => <div key={x.d} data-on={k === i || undefined} aria-hidden={k !== i}><h3>{x.day}: {x.name.toLowerCase()}</h3><p>{x.text}</p><p className="facts">{x.time}<br />{x.where}</p></div>)}</div>
          <div className="row"><button type="button" className="btn" onClick={() => go('Stay', { day: `${w.day}, ${w.name}` })}>Save me a chair</button></div>
        </div>
        <div className="screen">{near && WEEK.map((x, i) => show.includes(i) && <img key={x.d} src={`/img/${x.img}.webp`} alt={show[0] === i ? `${x.name} at Kanvaz Resort` : ''} data-on={show[0] === i || undefined} data-old={(show[1] === i && show[0] !== i) || undefined} />)}<p className="every">Yoga every day, 8:00 am and 5:30 pm</p></div>
      </div>
      <div className="rail" ref={rail} data-gl={gl || undefined}><div className="deck">
        <canvas ref={cv} aria-hidden="true" />
        <div className="days" role="group" aria-label="Open a deckchair to choose a day" onKeyDown={key}>{WEEK.map((x, i) => {
          const t = onTouch(() => choose(i), 260);
          return <button type="button" key={x.d} aria-pressed={k === i} aria-label={`${x.day}, ${x.name}`} onClick={() => choose(i)} onPointerDown={(e) => { t.onPointerDown(e); down(i)(e); }} onPointerMove={(e) => { move(e); if (!drag.current) t.onPointerMove(e); }} onPointerLeave={t.onPointerLeave} onPointerUp={up} onPointerCancel={up}><span>{x.d}</span></button>;
        })}</div>
      </div></div>
    </section>
  );
}

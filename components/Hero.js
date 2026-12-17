'use client';
import { useEffect, useRef, useState } from 'react';
import { HERO } from '@/lib/data';
import { load, still } from '@/lib/gl';
import { wall } from '@/lib/wall';
export default function Hero({ go }) {
  const cv = useRef(null), box = useRef(null), [i, setI] = useState(0), [gl, setGl] = useState(false);
  useEffect(() => {
    let w, t, off = false, at = 0, vis = true, last = performance.now();
    const small = innerWidth < 700, url = (k) => `/img/${HERO[k].id}${small ? '-m' : ''}.webp`, el = box.current;
    const next = async (x, y) => {
      if (off || w?.busy()) return;
      const k = (at + 1) % HERO.length; let im; try { im = await load(url(k)); } catch { return; }
      if (off || w?.busy()) return;
      at = k; last = performance.now(); setI(k);
      if (w) { await w.to(im, x, y); last = performance.now(); }
    };
    const spots = [[.85, .3], [.6, .9], [.95, .75], [.5, .1]];
    const begin = async () => {
      if (!still()) { try { const im = await load(url(0)); if (off) return; w = wall(cv.current, im); if (w) { w.run(vis); setGl(true); } } catch { /* the photo stays */ } }
      t = setInterval(() => { if (vis && !document.hidden && performance.now() - last > 6500) next(...spots[at]); }, 400);
    };
    const id = setTimeout(begin, 500);
    const pos = (e) => { const r = el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    const move = (e) => e.pointerType === 'mouse' && w?.point(pos(e)), leave = () => w?.point(null), click = (e) => { if (!e.target.closest('a,button')) next(...pos(e)); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); el.addEventListener('click', click);
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; w?.run(vis); }); io.observe(el);
    return () => { off = true; clearTimeout(id); clearInterval(t); io.disconnect(); w?.end(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.removeEventListener('click', click); };
  }, []);
  return (
    <section id="top" className="hero" ref={box}>
      {HERO.map((h, k) => (k === 0 || k === i) && <picture key={h.id} className={k === i ? 'on' : ''}><source media="(max-width:699px)" srcSet={`/img/${h.id}-m.webp`} /><img src={`/img/${h.id}.webp`} alt={k === i ? h.alt : ''} fetchPriority={k ? 'auto' : 'high'} /></picture>)}
      <canvas ref={cv} aria-hidden="true" style={{ opacity: gl ? 1 : 0 }} />
      <div className="shade" />
      <div className="copy">
        <h1>Your home, far from home</h1>
        <p>A lifestyle resort in the heart of Seminyak, just steps from the beach.</p>
        <div className="row"><button type="button" className="btn" onClick={() => go('Stay')}>Plan your stay</button><a className="btn ghost" href="#rooms">See the rooms</a></div>
      </div>
    </section>
  );
}

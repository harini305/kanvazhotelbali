'use client';
import { useEffect, useRef, useState } from 'react';
import { NAV, PHONE, TEL } from '@/lib/data';
import Hero from './Hero';
import { Resort, Rooms, Eat, Wellness } from './Sections';
import Week from './Week';
import Plan from './Plan';
function Footer() {
  return <footer className="footer"><img src="/logo-light.svg" alt="Kanvaz Resort Seminyak" width="170" height="45" /><nav aria-label="Footer">{NAV.map(([a, b]) => <a key={a} href={'#' + a}>{b}</a>)}<a href="/privacy">Privacy</a></nav><div><a href="mailto:info-seminyak@kanvazhotelbali.com">Email</a><a href="https://www.instagram.com/kanvazresortseminyak/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/Kanvaz-Resort-Seminyak-1201095016706568/" target="_blank" rel="noopener">Facebook</a><a href={`tel:+${PHONE}`}>{TEL}</a></div><small>© 2026 Kanvaz Resort Seminyak</small></footer>;
}
export default function Kanvaz() {
  const [topic, setTopic] = useState('Stay'), [picks, setPicks] = useState({}), [solid, setSolid] = useState(false), [end, setEnd] = useState(false), [menu, setMenu] = useState(false), main = useRef(null);
  const go = (t, p) => { setTopic(t); if (p) setPicks((o) => ({ ...o, ...p })); setMenu(false); setTimeout(() => document.getElementById('plan').scrollIntoView(), 30); };
  useEffect(() => {
    const on = () => { setSolid(scrollY > innerHeight * .75); setEnd(document.getElementById('plan').getBoundingClientRect().top < innerHeight * .4); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.dataset.seen = ''; io.unobserve(e.target); } }), { rootMargin: '0px 0px -22% 0px' });
    main.current.querySelectorAll('.sec').forEach((s) => io.observe(s));
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); io.disconnect(); };
  }, []);
  return (
    <>
      <a className="skip" href="#resort">Skip to content</a>
      <header className="header" data-solid={solid || menu || undefined} data-end={end || undefined} inert={end}>
        <a href="#top" className="logo" aria-label="Kanvaz Resort, back to top"><img src="/logo-light.svg" alt="" width="170" height="45" /><img src="/logo.svg" alt="" width="170" height="45" /></a>
        <nav id="menu" data-open={menu || undefined} aria-label="Main">{NAV.map(([a, b]) => <a key={a} href={'#' + a} onClick={() => setMenu(false)}>{b}</a>)}{menu && <a href="#plan" onClick={() => setMenu(false)}>Plan your stay</a>}</nav>
        <button type="button" className="btn" onClick={() => go('Stay')}>Plan your stay</button>
        <button type="button" className="burger" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </header>
      <main ref={main}><Hero go={go} /><Resort go={go} /><Rooms go={go} /><Eat go={go} /><Wellness go={go} /><Week go={go} /><Plan topic={topic} setTopic={setTopic} picks={picks} drop={(k) => setPicks((o) => ({ ...o, [k]: '' }))} /></main>
      <Footer />
      <a className="wa" data-end={end || undefined} href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.500 20.500l1.300-4.200A8.800 8.800 0 1 1 8 19.400z" /><path d="M9 8.200c0 3.600 3.200 6.800 6.800 6.800l.7-1.800-2.200-1.100-.9.900a6 6 0 0 1-2.400-2.400l.9-.9-1.100-2.200z" /></svg></a>
    </>
  );
}

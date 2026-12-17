'use client';
import { useState } from 'react';
import { TOPICS, SPACES, PHONE, TEL, MAIL, MAP } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import Cloth from './Cloth';
import Dialog from './Dialog';
const iso = (d) => new Date(Date.now() + 288e5 + d * 864e5).toISOString().slice(0, 10);
const nice = (s) => new Date(s + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export default function Plan({ topic, setTopic, picks, drop }) {
  const [f, setF] = useState({ from: '', to: '', guests: '2', name: '', note: '' }), [err, setErr] = useState(''), [open, setOpen] = useState(false);
  const set = (k) => (e) => { setErr(''); setF({ ...f, [k]: e.target.value }); };
  const n = Math.max(0, +f.guests || 0), fits = SPACES.filter((s) => s.max >= n), saved = Object.entries(picks).filter(([, v]) => v);
  const send = (how) => {
    if (!f.name.trim() || !f.from || n < 1) { setErr('Please add your name, a date and the number of guests.'); return; }
    if (topic === 'Stay' && f.to && f.to <= f.from) { setErr('Check-out needs to be after check-in.'); return; }
    const t = [`Hello Kanvaz, I would like to ask about: ${topic.toLowerCase()}.`, `Name: ${f.name.trim()}`, `Date: ${nice(f.from)}${topic === 'Stay' && f.to ? ' to ' + nice(f.to) : ''}`, `Guests: ${n}`, ...saved.map(([, v]) => `Chosen: ${v}`), topic === 'Event' && fits.length && `Spaces that fit: ${fits.map((s) => s.name).join(', ')}`, f.note.trim() && `Note: ${f.note.trim()}`].filter(Boolean).join('\n');
    if (how === 'wa') window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
    else location.href = `mailto:${MAIL[topic]}?subject=${encodeURIComponent(topic + ' enquiry')}&body=${encodeURIComponent(t)}`;
  };
  return (
    <section id="plan" className="sec plan"><div className="in two">
      <form className="text" noValidate onSubmit={(e) => { e.preventDefault(); send('wa'); }}>
        <h2><span>Tell us what you need</span></h2>
        <p>Choose a topic and ask about rates or availability. Your message opens ready to send.</p>
        <div className="switch" role="group" aria-label="What is this about?">{Object.keys(TOPICS).map((t) => <button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)} {...onTouch(() => setTopic(t))}>{t}</button>)}</div>
        <div className="fields" data-stay={topic === 'Stay' || undefined}>
          <label>{topic === 'Stay' ? 'Check-in' : 'Date'}<input type="date" name="from" min={iso(0)} value={f.from} onChange={set('from')} suppressHydrationWarning /></label>
          {topic === 'Stay' && <label>Check-out<input type="date" name="to" min={f.from || iso(1)} value={f.to} onChange={set('to')} suppressHydrationWarning /></label>}
          <label>Guests<input type="number" name="guests" inputMode="numeric" min="1" max="150" value={f.guests} onChange={set('guests')} /></label>
          <label className="wide">Your name<input name="name" autoComplete="name" value={f.name} onChange={set('name')} /></label>
          <label className="wide">Anything else<input name="note" value={f.note} onChange={set('note')} placeholder={topic === 'Event' ? 'Kind of event, seating, food' : 'Arrival time, requests'} /></label>
        </div>
        {topic === 'Event' && <div className="spaces" aria-live="polite">{SPACES.map((s) => <span key={s.name} data-fit={s.max >= n || undefined}><b>{s.name}</b> {s.max >= n ? `fits ${n || 1}` : `up to ${s.max}`}</span>)}<button type="button" className="word" onClick={() => setOpen(true)}>Seating plans</button></div>}
        {saved.length > 0 && <div className="chips picks">{saved.map(([k, v]) => <button type="button" key={k} onClick={() => drop(k)} aria-label={`Remove ${v}`}>{v} ×</button>)}</div>}
        {err && <p className="err" role="alert">{err}</p>}
        <div className="row"><button className="btn">Send by WhatsApp</button><button type="button" className="btn line" onClick={() => send('mail')}>Send by email</button></div>
      </form>
      <div className="side"><Cloth img={TOPICS[topic][0]} alt={TOPICS[topic][1]} corner={1} /><address><b>Jl. Petitenget 188, Seminyak, Kuta Utara 80361, Bali</b><a href={`tel:+${PHONE}`}>{TEL}</a><a href={MAP} target="_blank" rel="noopener">Get directions</a></address></div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Seating plans"><dl className="list">{SPACES.map((s) => <div key={s.name}><dt>{s.name}, {s.size}, up to {s.max} guests</dt><dd>{Object.entries(s.set).map(([a, b]) => `${a} ${b}`).join(', ')}</dd></div>)}</dl><p className="note">All three have a projector and screen, a whiteboard or flip chart, Wi-Fi and a sound system.</p></Dialog>
    </div></section>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import { load, still } from '@/lib/gl';
import { pull } from '@/lib/cloth';
// A photo that arrives as loose canvas and is pulled tight, on first view and whenever `img` changes.
export default function Cloth({ img, alt, corner = 0, className = '', plain }) {
  const box = useRef(null), cv = useRef(null), want = useRef(img), run = useRef(false), shown = useRef(img), turn = useRef(corner), play = useRef(null);
  const [src, setSrc] = useState(img), [open, setOpen] = useState(false);
  want.current = img;
  play.current = async (quiet) => {
    if (run.current) return; run.current = true;
    const next = want.current;
    try {
      const el = await load(`/img/${next}.webp`);
      if (!quiet && !still() && cv.current) { const c = cv.current; c.style.opacity = 1; await Promise.race([pull(c, el, turn.current % 4), new Promise((r) => setTimeout(r, 2600))]); turn.current += 1; }
    } catch { /* the plain photo still shows */ }
    shown.current = next; setSrc(next); setOpen(true);
    setTimeout(() => { if (cv.current) cv.current.style.opacity = 0; run.current = false; if (want.current !== shown.current) play.current(); }, 60);
  };
  useEffect(() => {
    let t; const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); t = setTimeout(() => play.current(), 110 * (corner % 4)); }, { threshold: .25 });
    io.observe(box.current); return () => { io.disconnect(); clearTimeout(t); };
  }, [corner]);
  useEffect(() => { if (open && img !== shown.current) play.current(plain); }, [img, open, plain]);
  return (
    <div ref={box} className={'cloth ' + className} data-open={open || undefined}>
      <img src={`/img/${src}.webp`} alt={alt} loading="lazy" decoding="async" draggable="false" />
      <canvas ref={cv} aria-hidden="true" />
    </div>
  );
}

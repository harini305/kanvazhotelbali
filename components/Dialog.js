'use client';
import { useEffect, useRef } from 'react';
export default function Dialog({ open, onClose, title, children }) {
  const r = useRef(null);
  useEffect(() => {
    const d = r.current, h = document.documentElement;
    if (open) { if (!d.open) d.showModal(); h.style.overflow = 'hidden'; return () => { h.style.overflow = ''; }; }
    if (d.open) d.close();
  }, [open]);
  return (
    <dialog ref={r} aria-label={title} onClose={onClose} onClick={(e) => e.target === r.current && onClose()}>
      <div className="dbody"><div className="dhead"><h3>{title}</h3><button type="button" className="btn line" onClick={onClose}>Close</button></div>{open && children}</div>
    </dialog>
  );
}

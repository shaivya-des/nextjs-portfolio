'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const ACCENT = '#B4451F';

const PHRASES = [
  'Attack Capital / Product Designer',
  'Available for 2026',
  'New York · Remote',
];

export default function Nav({ currentPage }: { currentPage?: string }) {
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const phrase = PHRASES[pi];
      if (!deleting) {
        ci++;
        if (ci >= phrase.length) {
          deleting = true;
          setStatusText(phrase);
          timer = setTimeout(tick, 2600);
          return;
        }
      } else {
        ci--;
        if (ci <= 0) { deleting = false; pi = (pi + 1) % PHRASES.length; }
      }
      setStatusText(phrase.slice(0, ci));
      timer = setTimeout(tick, deleting ? 28 : 55);
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 50,
      display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 24,
      alignItems: 'center', padding: '20px 40px',
      font: '500 12px "IBM Plex Mono", monospace', textTransform: 'uppercase',
      letterSpacing: '0.06em', borderBottom: '1px solid #141414',
      background: '#F2F0EA',
    }}>
      <Link href="/" className="nav-link">Shaivya Shashwat</Link>
      <div style={{ color: 'rgba(20,20,20,0.6)' }}>Product Designer</div>
      <a href="mailto:shaivya2003@gmail.com" className="nav-link" style={{ color: 'rgba(20,20,20,0.75)' }}>
        shaivya2003@gmail.com
      </a>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <Link href="/#work" className="nav-link">Work</Link>
        <Link href="/#experience" className="nav-link">Experience</Link>
        <Link href="/about" className="nav-link">About</Link>
        <span style={{
          color: ACCENT, display: 'inline-flex', alignItems: 'center', gap: 7
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%', background: ACCENT,
            display: 'inline-block', animation: 'statusPulse 2.4s ease-in-out infinite'
          }} />
          {statusText}
          <span style={{
            display: 'inline-block', width: 1, height: 12, background: ACCENT,
            animation: 'caretBlink 1s step-end infinite'
          }} />
        </span>
      </div>
    </div>
  );
}

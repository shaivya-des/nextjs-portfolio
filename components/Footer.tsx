'use client';
import { useEffect, useState } from 'react';

export default function Footer({ accent = '#B4451F' }: { accent?: string }) {
  const [clockText, setClockText] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const date = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      setClockText(date + ' · ' + time + ' · Local');
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ padding: '72px 40px 48px', background: accent, color: '#F2F0EA', display: 'flex', flexDirection: 'column', gap: 56 }}>
      <a
        href="mailto:shaivya2003@gmail.com"
        className="footer-cta"
        style={{
          font: '900 96px/1 "Archivo", sans-serif', letterSpacing: '-0.03em',
          textTransform: 'uppercase', color: '#F2F0EA', display: 'inline-block',
        }}
      >
        Email me about your project ↗
      </a>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', font: '400 13px "IBM Plex Mono", monospace' }}>
        <div style={{ opacity: 0.8 }}>shaivya2003@gmail.com</div>
        <div style={{ display: 'flex', gap: 28 }}>
          <a href="https://www.linkedin.com/in/shaivya-shashwat/" target="_blank" rel="noopener">LinkedIn</a>
          
          <a href="/assets/resume.pdf" download="Shaivya-Shashwat-Resume.pdf">Resume ↓</a>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', font: '400 11px "IBM Plex Mono", monospace', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        <div>© 2026 Shaivya Shashwat</div>
        <div>{clockText}</div>
        <div>Designed as a product, not a template</div>
      </div>
    </div>
  );
}

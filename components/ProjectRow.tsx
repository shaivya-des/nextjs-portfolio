'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectRowProps {
  num: string;
  title: string;
  nature: string;
  role: string;
  year: string;
  imgSrc: string;
  imgAlt: string;
  overview: string;
  tools: string;
  company: string;
  href: string;
  defaultOpen?: boolean;
}

export default function ProjectRow({
  num, title, nature, role, year, imgSrc, imgAlt, overview, tools, company, href, defaultOpen = false
}: ProjectRowProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <>
      <div
        className="row-hover"
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'grid', gridTemplateColumns: '64px 1fr 360px 200px 110px 60px',
          alignItems: 'center', padding: '24px 40px',
          borderBottom: '1px solid rgba(20,20,20,0.25)', cursor: 'pointer',
        }}
      >
        <div style={{ font: '500 13px "IBM Plex Mono", monospace' }}>{num}</div>
        <div style={{ font: '800 42px "Archivo", sans-serif', letterSpacing: '-0.02em' }}>{title}</div>
        <div style={{ font: '400 14px "Archivo", sans-serif', opacity: 0.7 }}>{nature}</div>
        <div style={{ font: '400 12px "IBM Plex Mono", monospace', opacity: 0.7 }}>{role}</div>
        <div style={{ font: '400 12px "IBM Plex Mono", monospace', opacity: 0.7 }}>{year}</div>
        <div className="row-chev" style={{ font: '400 20px "Archivo", sans-serif', textAlign: 'right' }}>
          {open ? '−' : '+'}
        </div>
      </div>
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? 860 : 0,
        transition: 'max-height 0.6s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div style={{ padding: '32px 40px 40px', borderBottom: '1px solid rgba(20,20,20,0.25)', background: '#141414' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'start' }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
              <Image
                src={imgSrc} alt={imgAlt} fill
                style={{ objectFit: 'cover', objectPosition: 'top center', border: '1px solid rgba(242,240,234,0.3)' }}
                sizes="(max-width: 1400px) 800px, 1000px"
              />
            </div>
            <div style={{ color: '#F2F0EA', display: 'flex', flexDirection: 'column', gap: 16, font: '400 14px/1.6 "Archivo", sans-serif' }}>
              <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(242,240,234,0.5)' }}>Overview</div>
              <div style={{ opacity: 0.85 }}>{overview}</div>
              <div style={{ font: '400 12px/1.8 "IBM Plex Mono", monospace', color: 'rgba(242,240,234,0.55)' }}>
                {tools}<br />{role} · {company}
              </div>
              <Link
                href={href}
                className="link-expand"
                style={{ font: '500 13px "IBM Plex Mono", monospace', color: '#E8A07A', textTransform: 'uppercase', letterSpacing: '0.06em' }}
              >
                Read the case study →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

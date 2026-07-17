'use client';
import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import Image from 'next/image';

const ACCENT = '#B4451F';

const STATS = [
  { value: '2+', label: 'Years designing enterprise products' },
  { value: '4', label: 'AI-powered SaaS products shipped' },
  { value: '1,100+', label: 'Component variants in design system' },
  { value: '2x', label: 'Weekly impressions growth at Arnifi' },
];

const SKILLS = [
  { category: 'Design', items: ['Product Design', 'UX Research', 'Interaction Design', 'Design Systems', 'Prototyping', 'Visual Design'] },
  { category: 'Tools', items: ['Figma', 'After Effects', 'Lottie', 'Framer', 'Claude', 'Lovable'] },
  { category: 'Methods', items: ['User Interviews', 'Usability Testing', 'Jobs-to-be-Done', 'Component Architecture', 'Token Systems', 'Accessibility'] },
];

export default function AboutPage() {
  useScrollReveal();
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Nav currentPage="about" />

      {/* Hero */}
      <div style={{ padding: '80px 40px 64px', borderBottom: '1px solid #141414', position: 'relative', overflow: 'hidden' }}>
        <div className="dotted-bg" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />
        <div style={{
          font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase',
          letterSpacing: '0.1em', color: ACCENT, marginBottom: 24, position: 'relative',
          opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'none' : 'translateY(12px)',
          transition: 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)',
        }}>About</div>
        <h1 style={{
          position: 'relative', margin: 0,
          font: '900 88px/0.95 "Archivo", sans-serif', letterSpacing: '-0.03em',
          textTransform: 'uppercase', maxWidth: 900,
          opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'none' : 'translateY(24px)',
          transition: 'opacity 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s',
        }}>
          Shaivya<br /><span style={{ color: ACCENT }}>Shashwat</span>
        </h1>
        <div style={{
          position: 'relative', marginTop: 40, display: 'grid',
          gridTemplateColumns: '1fr 1fr', gap: 40, maxWidth: 960,
          opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s',
        }}>
          <div style={{ font: '400 22px/1.55 "Archivo", sans-serif', color: 'rgba(20,20,20,0.75)' }}>
            I design clear, high-utility experiences for complex products, from healthcare operations to legal tech. Currently at Attack Capital, New York. Previously at Arnifi, Dubai.
          </div>
          <div style={{ font: '400 17px/1.65 "Archivo", sans-serif', color: 'rgba(20,20,20,0.55)' }}>
            I work in Figma and build in Claude and Lovable, which means I can take an idea from a blank frame to a working, testable prototype in hours. That breadth, visual craft plus AI-powered execution, is what I bring to every product I work on.
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div data-reveal style={{ padding: '64px 40px', borderBottom: '1px solid #141414', background: '#141414', color: '#F2F0EA' }}>
        <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(242,240,234,0.5)', marginBottom: 48 }}>Design Philosophy</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 48 }}>
          {[
            { n: '01', title: 'Systems over screens', body: 'A component that scales beats a screen that wows. I think in tokens, variants, and states before I think in pixels.' },
            { n: '02', title: 'Craft in the details', body: 'The right spacing, the right weight, the right motion. These are not finishing touches — they are the product.' },
            { n: '03', title: 'AI as a design partner', body: 'I prototype with Claude and Lovable to test ideas before engineering touches them. Speed without shortcuts.' },
          ].map((p) => (
            <div key={p.n} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ font: '500 11px "IBM Plex Mono", monospace', color: ACCENT }}>{p.n}</div>
              <div style={{ font: '700 22px "Archivo", sans-serif', letterSpacing: '-0.01em' }}>{p.title}</div>
              <div style={{ font: '400 15px/1.65 "Archivo", sans-serif', color: 'rgba(242,240,234,0.65)' }}>{p.body}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div data-reveal style={{ padding: '64px 40px', borderBottom: '1px solid #141414' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
          {STATS.map((s) => (
            <div key={s.value} style={{ padding: '40px 32px', border: '1px solid rgba(20,20,20,0.15)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ font: '900 64px/1 "Archivo", sans-serif', letterSpacing: '-0.03em', color: ACCENT }}>{s.value}</div>
              <div style={{ font: '400 14px/1.5 "Archivo", sans-serif', color: 'rgba(20,20,20,0.65)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div data-reveal style={{ padding: '64px 40px', borderBottom: '1px solid #141414' }}>
        <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(20,20,20,0.5)', marginBottom: 48 }}>Experience</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { company: 'Attack Capital', role: 'Product Designer', period: 'Dec 2025 - Present', location: 'New York', body: 'End-to-end UX across four AI-powered SaaS products: HealOS, LegalClerk, OpenMic, and SalesRoleplay. Working directly with founders from zero to production-ready interfaces.' },
            { company: 'Arnifi', role: 'Product Designer', period: 'Oct 2024 - Dec 2025', location: 'Dubai', body: 'Built the Arnifi Design System from scratch — 624 tokens, 1,100+ components. Refined core product UI and produced 15+ motion videos that doubled weekly impressions from 15k to 32k.' },
            { company: 'KIIT University', role: 'B.Tech, Computer Science', period: '2021 - 2025', location: 'Bhubaneswar', body: 'Google UX Design Professional Certificate. Combined engineering foundations with a self-directed path into product design.' },
          ].map((e, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 48, padding: '36px 0', borderTop: '1px solid rgba(20,20,20,0.12)' }}>
              <div>
                <div style={{ font: '400 12px "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.5)', marginBottom: 6 }}>{e.period}</div>
                <div style={{ font: '400 12px "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.4)' }}>{e.location}</div>
              </div>
              <div>
                <div style={{ font: '700 24px "Archivo", sans-serif', marginBottom: 4 }}>{e.company}</div>
                <div style={{ font: '500 14px "IBM Plex Mono", monospace', color: ACCENT, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{e.role}</div>
                <div style={{ font: '400 16px/1.65 "Archivo", sans-serif', color: 'rgba(20,20,20,0.7)' }}>{e.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div data-reveal style={{ padding: '64px 40px', borderBottom: '1px solid #141414' }}>
        <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(20,20,20,0.5)', marginBottom: 48 }}>Skills + Tools</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
          {SKILLS.map((s) => (
            <div key={s.category}>
              <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: ACCENT, marginBottom: 20 }}>{s.category}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {s.items.map((item) => (
                  <div key={item} style={{ font: '400 16px "Archivo", sans-serif', color: 'rgba(20,20,20,0.8)', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: ACCENT, display: 'inline-block', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

'use client';
import { useState } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';
const SCREENS = [
  { src: '/assets/salesroleplay/homepage-169.png', label: 'Homepage', desc: 'The product landing page, designed to immediately communicate the value of AI-powered sales training.' },
  { src: '/assets/salesroleplay/persona-library-169.png', label: 'Persona Library', desc: 'Browse and select AI buyer personas by industry, seniority, and objection style.' },
  { src: '/assets/salesroleplay/product-personas-169.png', label: 'Product Personas', desc: 'Detailed persona cards with personality traits, pain points, and communication style.' },
  { src: '/assets/salesroleplay/product-scoring-169.png', label: 'Scoring', desc: 'Post-call AI scoring across objection handling, pace, clarity, and closing technique.' },
  { src: '/assets/salesroleplay/pricing-169.png', label: 'Pricing', desc: 'Clear, conversion-optimised pricing page with feature comparison.' },
];

export default function SalesRoleplayPage() {
  useScrollReveal();
  const [active, setActive] = useState(0);
  return (
    <>
      <Nav />
      <div style={{ padding:'80px 40px 64px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:A,marginBottom:20 }}>Case Study — 04</div>
        <h1 style={{ margin:'0 0 24px',font:'900 96px/0.9 "Archivo",sans-serif',letterSpacing:'-.035em',textTransform:'uppercase' }}>Sales<br />Roleplay</h1>
        <p style={{ font:'400 22px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.7)',maxWidth:720,margin:'0 0 48px' }}>
          Sales reps practice against AI buyers and get structured feedback on every call, no manager time required. As lead designer I owned the whole product surface: marketing site, persona library, live call experience, and the scoring system.
        </p>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['Role','Lead Designer'],['Company','Attack Capital'],['Year','2026'],['Artifacts','Figma, Prototype']].map(([k,v]) => (
            <div key={k} style={{ padding:'24px',border:'1px solid rgba(242,240,234,.12)',display:'flex',flexDirection:'column',gap:8 }}>
              <div style={{ font:'500 10px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:'rgba(242,240,234,.4)' }}>{k}</div>
              <div style={{ font:'500 15px "Archivo",sans-serif' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div data-reveal style={{ display:'grid',gridTemplateColumns:'1fr 1fr',borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'64px 40px',borderRight:'1px solid #141414' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Problem</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Sales reps only learn from real losses</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Traditional sales training uses role-play with managers — infrequent, subjective, and time-consuming for both sides. Reps only get real feedback after losing actual deals. By then, the patterns are already set.</p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Solution</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Practice at scale, score every call</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>SalesRoleplay lets reps practice against AI buyers that push back with realistic objections. After every call, they get a structured score across multiple dimensions — so they improve systematically, not by luck.</p>
        </div>
      </div>

      <div data-reveal style={{ borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'48px 40px 24px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:16 }}>Key Screens</div>
        </div>
        <div style={{ padding:'0 40px',display:'flex',gap:12,overflowX:'auto',paddingBottom:16 }}>
          {SCREENS.map((s,i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ font:'500 12px "IBM Plex Mono",monospace',padding:'10px 20px',border:'1px solid #141414',background:i===active?'#141414':'transparent',color:i===active?'#F2F0EA':'#141414',cursor:'pointer',whiteSpace:'nowrap',flexShrink:0,transition:'all .15s' }}>
              {s.label}
            </button>
          ))}
        </div>
        <div style={{ padding:'24px 40px 48px',display:'grid',gridTemplateColumns:'1fr 280px',gap:32 }}>
          <div style={{ position:'relative',width:'100%',aspectRatio:'16/9' }}>
            <Image src={SCREENS[active].src} alt={SCREENS[active].label} fill style={{ objectFit:'cover',objectPosition:'top',border:'1px solid rgba(20,20,20,.15)' }} sizes="900px" />
          </div>
          <div style={{ display:'flex',flexDirection:'column',gap:16,justifyContent:'center' }}>
            <div style={{ font:'700 24px "Archivo",sans-serif' }}>{SCREENS[active].label}</div>
            <div style={{ font:'400 15px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)' }}>{SCREENS[active].desc}</div>
          </div>
        </div>
      </div>

      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>Product in Motion</div>
        <video src="/assets/salesroleplay/walkthrough-site.mp4" autoPlay muted loop playsInline style={{ width:'100%',aspectRatio:'16/9',objectFit:'cover',border:'1px solid rgba(20,20,20,.15)' }} />
      </div>

      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Outcomes</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2 }}>
          {[['Unlimited','Practice calls per rep, no manager scheduling needed'],['5','Scoring dimensions per call session'],['Instant','Structured feedback, no waiting for 1:1s']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(242,240,234,.1)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.6)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:'40px',borderBottom:'1px solid #141414',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Next Case Study</div>
        <a href="/case-studies/arnifi-design-system" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>Arnifi Design System →</a>
      </div>
      <Footer />
    </>
  );
}

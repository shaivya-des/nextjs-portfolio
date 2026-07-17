'use client';
import { useState } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';
const SCREENS = [
  { src: '/assets/healos/dashboard-169.png', label: 'Command Dashboard', desc: 'All active workflows in one view — appointments, claims status, and staff activity without switching apps.' },
  { src: '/assets/healos/patients-169.png', label: 'Patient Records', desc: 'Unified patient timeline. Intake notes, visit history, and active claims linked to a single profile.' },
  { src: '/assets/healos/eligibility-169.png', label: 'Eligibility Verification', desc: 'Real-time insurance checks before appointments. Instant coverage visibility eliminates front-desk guesswork.' },
  { src: '/assets/healos/claims-overview-169.png', label: 'Claims Overview', desc: 'Pipeline view of every claim — status, payer, and action required at a glance.' },
  { src: '/assets/healos/fax-dashboard-169.png', label: 'Fax Dashboard', desc: 'Incoming faxes auto-parsed and routed. No more manual triage of paper-thin PDFs.' },
  { src: '/assets/healos/scribe-records-169.png', label: 'AI Scribe Records', desc: 'AI-generated visit notes ready for provider review — structured, accurate, and HIPAA-ready.' },
];

export default function HealOSPage() {
  useScrollReveal();
  const [active, setActive] = useState(0);

  return (
    <>
      <Nav />
      {/* Hero */}
      <div style={{ padding: '80px 40px 64px', borderBottom: '1px solid #141414', background: '#141414', color: '#F2F0EA' }}>
        <div style={{ font: '500 11px "IBM Plex Mono",monospace', textTransform: 'uppercase', letterSpacing: '.1em', color: A, marginBottom: 20 }}>Case Study — 01</div>
        <h1 style={{ margin: '0 0 24px', font: '900 96px/0.9 "Archivo",sans-serif', letterSpacing: '-.035em', textTransform: 'uppercase' }}>
          HealOS
        </h1>
        <p style={{ font: '400 22px/1.5 "Archivo",sans-serif', color: 'rgba(242,240,234,.7)', maxWidth: 720, margin: '0 0 48px' }}>
          Five disconnected tools consolidated into one AI-powered operations platform, cutting workflow friction by 40% for 80+ practice staff. I led the end-to-end design: research, information architecture, every screen, and the interactive prototype.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2 }}>
          {[['Role','Lead Product Designer'],['Company','Attack Capital'],['Year','2026'],['Artifacts','Figma, Prototype, Videos']].map(([k,v]) => (
            <div key={k} style={{ padding: '24px', border: '1px solid rgba(242,240,234,.12)', display:'flex',flexDirection:'column',gap:8 }}>
              <div style={{ font: '500 10px "IBM Plex Mono",monospace', textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(242,240,234,.4)' }}>{k}</div>
              <div style={{ font: '500 15px "Archivo",sans-serif' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Problem */}
      <div data-reveal style={{ display:'grid',gridTemplateColumns:'1fr 1fr',borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'64px 40px', borderRight:'1px solid #141414' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Problem</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Five tools to run one practice</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>
            Practice staff juggled five disconnected systems: an EHR, a scheduling app, a fax queue, a claims portal, and a spreadsheet for eligibility. Every patient visit required context-switching across all five. Staff spent more time managing software than managing patients.
          </p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Goal</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>One platform for every workflow</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>
            Design a unified operations hub where every clinical and administrative task lives in one place, with AI handling the repetitive work so staff can focus on patients.
          </p>
        </div>
      </div>

      {/* Screen gallery */}
      <div data-reveal style={{ borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'48px 40px 24px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:16 }}>Key Screens</div>
        </div>
        <div style={{ padding:'0 40px', display:'flex', gap:12, overflowX:'auto', paddingBottom:16 }}>
          {SCREENS.map((s,i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ font:'500 12px "IBM Plex Mono",monospace', padding:'10px 20px', border:'1px solid #141414', background: i===active ? '#141414':'transparent', color: i===active ? '#F2F0EA':'#141414', cursor:'pointer', whiteSpace:'nowrap', flexShrink:0, transition:'all .15s' }}>
              {s.label}
            </button>
          ))}
        </div>
        <div style={{ padding:'24px 40px 48px', display:'grid', gridTemplateColumns:'1fr 280px', gap:32 }}>
          <div style={{ position:'relative', width:'100%', aspectRatio:'16/9' }}>
            <Image src={SCREENS[active].src} alt={SCREENS[active].label} fill style={{ objectFit:'cover',objectPosition:'top',border:'1px solid rgba(20,20,20,.15)' }} sizes="900px" />
          </div>
          <div style={{ display:'flex',flexDirection:'column',gap:16,justifyContent:'center' }}>
            <div style={{ font:'700 24px "Archivo",sans-serif' }}>{SCREENS[active].label}</div>
            <div style={{ font:'400 15px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)' }}>{SCREENS[active].desc}</div>
          </div>
        </div>
      </div>

      {/* Outcomes */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Outcomes</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2 }}>
          {[['40%','Reduction in context-switching per workflow'],['5 to 1','Apps consolidated into a single platform'],['80+','Practice staff onboarded without training sessions']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(242,240,234,.1)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.6)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Next */}
      <div style={{ padding:'40px', borderBottom:'1px solid #141414', display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Next Case Study</div>
        <a href="/case-studies/legalclerk" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>LegalClerk →</a>
      </div>

      <Footer />
    </>
  );
}

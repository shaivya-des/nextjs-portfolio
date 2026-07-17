'use client';
import { useState } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';
const SCREENS = [
  { src: '/assets/legalclerk/dashboard-169.png', label: 'Dashboard', desc: 'All active matters, intake queue, and revenue pipeline in one view.' },
  { src: '/assets/legalclerk/cases-169.png', label: 'Cases', desc: 'Every case with status, assigned attorney, deadlines, and task queue at a glance.' },
  { src: '/assets/legalclerk/matters-169.png', label: 'Matters', desc: 'Detailed matter view with documents, contacts, notes, and timeline.' },
  { src: '/assets/legalclerk/ai-receptionist-169.png', label: 'AI Receptionist', desc: 'AI Clerk captures every inbound call, qualifies the lead, and routes it to the right attorney.' },
  { src: '/assets/legalclerk/calls-pipeline-169.png', label: 'Calls Pipeline', desc: 'Full call log with AI-generated summaries and next-step recommendations.' },
  { src: '/assets/legalclerk/team-169.png', label: 'Team', desc: 'Attorney workload view — active matters, capacity, and response time.' },
];

export default function LegalClerkPage() {
  useScrollReveal();
  const [active, setActive] = useState(0);
  return (
    <>
      <Nav />
      <div style={{ padding:'80px 40px 64px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:A,marginBottom:20 }}>Case Study — 02</div>
        <h1 style={{ margin:'0 0 24px',font:'900 96px/0.9 "Archivo",sans-serif',letterSpacing:'-.035em',textTransform:'uppercase' }}>LegalClerk</h1>
        <p style={{ font:'400 22px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.7)',maxWidth:720,margin:'0 0 48px' }}>
          A single source of truth from intake call to settlement for personal injury law firms. I designed the full platform, case management, AI Clerk intake flows, and attorney workload views, from concept to developer handoff.
        </p>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['Role','Product Designer'],['Company','Attack Capital'],['Year','2026'],['Artifacts','Figma, Prototype']].map(([k,v]) => (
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
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Intake chaos and missed leads</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Personal injury firms were losing qualified leads in voicemail. Intake coordinators missed calls during court hours. No system tracked which leads converted, which attorneys were overloaded, or where cases stalled in the pipeline.</p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Solution</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>AI Clerk, always on</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>An AI receptionist answers every call, qualifies the lead with structured intake questions, and routes it to the right attorney instantly. The case management platform gives the whole firm a single source of truth from intake to settlement.</p>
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

      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Outcomes</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2 }}>
          {[['24/7','AI Clerk intake coverage, designed so no call goes unanswered'],['Every call','Qualified with structured intake before attorney review'],['1','Source of truth from intake to settlement']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(242,240,234,.1)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.6)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:'40px',borderBottom:'1px solid #141414',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Next Case Study</div>
        <a href="/case-studies/openmic" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>OpenMic →</a>
      </div>
      <Footer />
    </>
  );
}

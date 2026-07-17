'use client';
import { useState } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';
const SCREENS = [
  { src: '/assets/openmic/dashboard-walkthrough.gif', label: 'Dashboard', desc: 'Live call status, queue depth, and agent health in one glanceable view.' },
  { src: '/assets/openmic/inbox-169.png', label: 'Inbox', desc: 'Every inbound message — call transcripts, SMS, voicemail — unified and threaded.' },
  { src: '/assets/openmic/agent-config-169.png', label: 'Agent Config', desc: 'Configure the AI receptionist personality, escalation rules, and knowledge base without code.' },
  { src: '/assets/openmic/voice-lab-169.png', label: 'Voice Lab', desc: 'Test the AI voice persona end-to-end before going live with real patients.' },
  { src: '/assets/openmic/onboarding-169.png', label: 'Onboarding', desc: 'Guided setup that gets a practice live in under 20 minutes.' },
  { src: '/assets/openmic/crm-169.png', label: 'CRM', desc: 'Patient contact records enriched from every call interaction automatically.' },
];

export default function OpenMicPage() {
  useScrollReveal();
  const [active, setActive] = useState(0);
  return (
    <>
      <Nav />
      <div style={{ padding:'80px 40px 64px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:A,marginBottom:20 }}>Case Study — 03</div>
        <h1 style={{ margin:'0 0 24px',font:'900 96px/0.9 "Archivo",sans-serif',letterSpacing:'-.035em',textTransform:'uppercase' }}>OpenMic</h1>
        <p style={{ font:'400 22px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.7)',maxWidth:720,margin:'0 0 48px' }}>
          A conversational AI receptionist that answers in under two seconds and gets a practice live in about 20 minutes. I designed the complete admin experience, dashboard, agent configuration, voice lab, and onboarding, as the sole product designer.
        </p>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['Role','Product Designer'],['Company','Attack Capital'],['Year','2026'],['Artifacts','Prototype, Videos']].map(([k,v]) => (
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
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Every missed call is a missed patient</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Healthcare practices lose up to 35% of new patient calls to voicemail during peak hours. Front desk staff can not simultaneously handle walk-ins, insurance queries, and inbound calls. Patients who hit voicemail simply call the next practice.</p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Solution</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Conversational AI, human warmth</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>OpenMic answers every call in under two seconds. It handles scheduling, insurance questions, and triage — and escalates to a human exactly when it should. The admin dashboard gives the practice full visibility into every interaction.</p>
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
            <Image src={SCREENS[active].src} alt={SCREENS[active].label} fill style={{ objectFit:'cover',objectPosition:'top',border:'1px solid rgba(20,20,20,.15)' }} sizes="900px" unoptimized />
          </div>
          <div style={{ display:'flex',flexDirection:'column',gap:16,justifyContent:'center' }}>
            <div style={{ font:'700 24px "Archivo",sans-serif' }}>{SCREENS[active].label}</div>
            <div style={{ font:'400 15px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)' }}>{SCREENS[active].desc}</div>
          </div>
        </div>
      </div>

      {/* Video */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>Product Walkthrough</div>
        <video src="/assets/openmic/dashboard-navigation.mp4" autoPlay muted loop playsInline style={{ width:'100%',aspectRatio:'16/9',objectFit:'cover',border:'1px solid rgba(20,20,20,.15)' }} />
      </div>

      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Outcomes</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2 }}>
          {[['<2s','AI answers every call in under two seconds'],['24/7','Coverage designed for peak-hour call overflow'],['~20min','Guided onboarding, from signup to live agent']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(242,240,234,.1)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.6)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:'40px',borderBottom:'1px solid #141414',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Next Case Study</div>
        <a href="/case-studies/salesroleplay" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>SalesRoleplay →</a>
      </div>
      <Footer />
    </>
  );
}

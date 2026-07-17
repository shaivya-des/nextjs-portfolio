'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';

const VIDEOS = [
  { src: '/assets/arnifi-motion/dashboard.mp4', title: 'Dashboard Reveal', desc: 'Full product dashboard, motion-first launch film for the platform redesign.' },
  { src: '/assets/arnifi-motion/cost-calculator.mp4', title: 'Cost Calculator', desc: 'Feature explainer — shows the cost calculator tool in action with smooth data transitions.' },
  { src: '/assets/arnifi-motion/docs.mp4', title: 'Document Workflow', desc: 'Product storytelling for the document automation feature. Screen-native motion.' },
  { src: '/assets/arnifi-motion/package-comparison.mp4', title: 'Package Comparison', desc: 'Marketing film comparing Arnifi service packages with animated data visualisation.' },
  { src: '/assets/arnifi-motion/partners.mp4', title: 'Partners', desc: 'Partner network launch film — shows the breadth of Arnifi integrations.' },
];

export default function ArnifiMotionPage() {
  useScrollReveal();
  return (
    <>
      <Nav />
      <div style={{ padding:'80px 40px 64px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:A,marginBottom:20 }}>Case Study — 06</div>
        <h1 style={{ margin:'0 0 24px',font:'900 96px/0.9 "Archivo",sans-serif',letterSpacing:'-.035em',textTransform:'uppercase' }}>Arnifi<br />Motion</h1>
        <p style={{ font:'400 22px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.7)',maxWidth:720,margin:'0 0 48px' }}>
          Weekly impressions more than doubled, 15,073 to 32,193, on the back of 15+ product films. I owned the full pipeline: concept, motion design, and edit, with a one-day turnaround per feature film.
        </p>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['Role','Motion + Product Designer'],['Company','Arnifi, Dubai'],['Year','2025'],['Artifacts','After Effects, Figma']].map(([k,v]) => (
            <div key={k} style={{ padding:'24px',border:'1px solid rgba(242,240,234,.12)',display:'flex',flexDirection:'column',gap:8 }}>
              <div style={{ font:'500 10px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:'rgba(242,240,234,.4)' }}>{k}</div>
              <div style={{ font:'500 15px "Archivo",sans-serif' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Context */}
      <div data-reveal style={{ display:'grid',gridTemplateColumns:'1fr 1fr',borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'64px 40px',borderRight:'1px solid #141414' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Brief</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Make the product legible on social</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Arnifi had a strong product but static marketing. Feature launches were announced with text posts. The brief was to create a repeatable motion format that would make complex B2B features immediately understandable in under 30 seconds.</p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Approach</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Screen-native storytelling</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Each film starts with the real product screen, no artificial dramatisation. Motion is used to guide attention, not decorate it. Titles appear as the feature reveals itself. The format became a template that could be turned around in one day per feature.</p>
        </div>
      </div>

      {/* Video grid */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:48 }}>The Films</div>
        <div style={{ display:'flex',flexDirection:'column',gap:64 }}>
          {VIDEOS.map((v,i) => (
            <div key={i} style={{ display:'grid',gridTemplateColumns: i%2===0 ? '1fr 320px' : '320px 1fr',gap:40,alignItems:'center' }}>
              {i%2===0 ? (
                <>
                  <video src={v.src} autoPlay muted loop playsInline style={{ width:'100%',aspectRatio:'16/9',objectFit:'cover',border:'1px solid rgba(20,20,20,.12)' }} />
                  <div>
                    <div style={{ font:'500 11px "IBM Plex Mono",monospace',color:A,textTransform:'uppercase',letterSpacing:'.08em',marginBottom:16 }}>Film {String(i+1).padStart(2,'0')}</div>
                    <div style={{ font:'700 28px "Archivo",sans-serif',marginBottom:16 }}>{v.title}</div>
                    <div style={{ font:'400 16px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)' }}>{v.desc}</div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div style={{ font:'500 11px "IBM Plex Mono",monospace',color:A,textTransform:'uppercase',letterSpacing:'.08em',marginBottom:16 }}>Film {String(i+1).padStart(2,'0')}</div>
                    <div style={{ font:'700 28px "Archivo",sans-serif',marginBottom:16 }}>{v.title}</div>
                    <div style={{ font:'400 16px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)' }}>{v.desc}</div>
                  </div>
                  <video src={v.src} autoPlay muted loop playsInline style={{ width:'100%',aspectRatio:'16/9',objectFit:'cover',border:'1px solid rgba(20,20,20,.12)' }} />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Results</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2 }}>
          {[['2x','Weekly impressions: 15k to 32k'],['15+','Product films produced'],['1 day','Average turnaround per film']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(242,240,234,.1)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.6)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:'40px',borderBottom:'1px solid #141414',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Back to Home</div>
        <a href="/" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>All Work →</a>
      </div>
      <Footer />
    </>
  );
}

'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const A = '#B4451F';

const TOKENS = [
  { name: 'Arnique', hex: '#5038B4', role: 'Primary brand, CTAs, links' },
  { name: 'Dusk/100', hex: '#F5F3FF', role: 'Surface backgrounds' },
  { name: 'Dusk/900', hex: '#1A1340', role: 'Dark text on light' },
  { name: 'Tang', hex: '#E87D2B', role: 'Caution, warnings' },
  { name: 'Moss', hex: '#2E7D52', role: 'Success, confirmations' },
  { name: 'Ruby', hex: '#C0392B', role: 'Error, destructive actions' },
];

export default function ArnifiDSPage() {
  useScrollReveal();
  return (
    <>
      <Nav />
      <div style={{ padding:'80px 40px 64px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:A,marginBottom:20 }}>Case Study — 05</div>
        <h1 style={{ margin:'0 0 24px',font:'900 88px/0.9 "Archivo",sans-serif',letterSpacing:'-.035em',textTransform:'uppercase' }}>Arnifi<br />Design<br />System</h1>
        <p style={{ font:'400 22px/1.5 "Archivo",sans-serif',color:'rgba(242,240,234,.7)',maxWidth:720,margin:'0 0 48px' }}>
          Design-to-dev friction cut by 40%, off-system colours eliminated from production. I built the entire system solo: 624 tokens, five colour families, and 1,100+ hand-built component variants covering product, ads, and video.
        </p>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['Role','Product Designer'],['Company','Arnifi, Dubai'],['Year','2025'],['Artifacts','Figma Library']].map(([k,v]) => (
            <div key={k} style={{ padding:'24px',border:'1px solid rgba(242,240,234,.12)',display:'flex',flexDirection:'column',gap:8 }}>
              <div style={{ font:'500 10px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.1em',color:'rgba(242,240,234,.4)' }}>{k}</div>
              <div style={{ font:'500 15px "Archivo",sans-serif' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Situation */}
      <div data-reveal style={{ display:'grid',gridTemplateColumns:'1fr 1fr',borderBottom:'1px solid #141414' }}>
        <div style={{ padding:'64px 40px',borderRight:'1px solid #141414' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Situation</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>A design system too small for the product</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>The existing system had a restricted colour palette with poor hue and saturation variation, causing designers to use off-system colours regularly. Components were sparse, so designers built one-off solutions that could not be reused. Developers had no reliable token reference, creating inconsistency in implementation.</p>
        </div>
        <div style={{ padding:'64px 40px' }}>
          <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:32 }}>The Decision</div>
          <h2 style={{ font:'800 40px/1.1 "Archivo",sans-serif',letterSpacing:'-.02em',margin:'0 0 24px' }}>Rebuild completely, not patch</h2>
          <p style={{ font:'400 17px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Rather than extend a broken foundation, I rebuilt from scratch. Five colour families with systematic hue steps. Every component hand-built with exhaustive state variants. The goal was a system diverse enough that designers would never need to go off-system, and structured enough that developers could implement without guessing.</p>
        </div>
      </div>

      {/* Colour system */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:48 }}>Colour System</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:2,marginBottom:48 }}>
          {TOKENS.map((t) => (
            <div key={t.name} style={{ display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ height:100,background:t.hex,border:'1px solid rgba(20,20,20,.1)' }} />
              <div style={{ font:'500 13px "Archivo",sans-serif' }}>{t.name}</div>
              <div style={{ font:'400 11px "IBM Plex Mono",monospace',color:'rgba(20,20,20,.5)' }}>{t.hex}</div>
              <div style={{ font:'400 12px "Archivo",sans-serif',color:'rgba(20,20,20,.6)' }}>{t.role}</div>
            </div>
          ))}
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:48 }}>
          <div>
            <div style={{ font:'700 22px "Archivo",sans-serif',marginBottom:16 }}>Arnique, the signature colour</div>
            <p style={{ font:'400 16px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>The primary brand colour, a blend of Arnifi and Unique. Used for all primary actions, links, and key UI moments. Available in 10 steps from 50 to 950 for full surface range.</p>
          </div>
          <div>
            <div style={{ font:'700 22px "Archivo",sans-serif',marginBottom:16 }}>Semantic colours with clear roles</div>
            <p style={{ font:'400 16px/1.65 "Archivo",sans-serif',color:'rgba(20,20,20,.7)',margin:0 }}>Every semantic colour has a documented role. Developers never choose a colour by aesthetic judgment, they pick a role. This single change eliminated off-system colours from production builds.</p>
          </div>
        </div>
      </div>

      {/* Typography */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414',background:'#141414',color:'#F2F0EA' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(242,240,234,.5)',marginBottom:48 }}>Typography System</div>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:48 }}>
          <div>
            <div style={{ font:'400 13px "IBM Plex Mono",monospace',color:'rgba(242,240,234,.5)',marginBottom:16,textTransform:'uppercase',letterSpacing:'.06em' }}>Inter UI, product interface</div>
            <div style={{ font:'400 72px/1 "Archivo",sans-serif' }}>Aa</div>
            <div style={{ font:'400 16px/1.6 "Archivo",sans-serif',color:'rgba(242,240,234,.65)',marginTop:16 }}>Named text styles: Lo-D1-500, He-H1-600, Pa-P1-400. Every size and weight has a semantic name, not just a pixel value. Copy-pasting between frames preserves the token, not the raw number.</div>
          </div>
          <div>
            <div style={{ font:'400 13px "IBM Plex Mono",monospace',color:'rgba(242,240,234,.5)',marginBottom:16,textTransform:'uppercase',letterSpacing:'.06em' }}>Lora, display and marketing</div>
            <div style={{ font:'700 72px/1 "Lora",serif' }}>Aa</div>
            <div style={{ font:'400 16px/1.6 "Archivo",sans-serif',color:'rgba(242,240,234,.65)',marginTop:16 }}>A serif display scale for marketing moments, campaign headers, and hero sections. A separate grammar from the product UI, used sparingly and intentionally.</div>
          </div>
        </div>
      </div>

      {/* Outcomes */}
      <div data-reveal style={{ padding:'64px 40px',borderBottom:'1px solid #141414' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)',marginBottom:48 }}>Impact</div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2 }}>
          {[['40%','Less design-to-dev friction'],['1,100+','Component variants built by hand'],['624','Design tokens across 5 colour families'],['0','Off-system colours in production after launch']].map(([v,l]) => (
            <div key={v} style={{ padding:'40px 32px',border:'1px solid rgba(20,20,20,.15)',display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ font:'900 56px/1 "Archivo",sans-serif',letterSpacing:'-.03em',color:A }}>{v}</div>
              <div style={{ font:'400 14px/1.5 "Archivo",sans-serif',color:'rgba(20,20,20,.65)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:'40px',borderBottom:'1px solid #141414',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        <div style={{ font:'500 11px "IBM Plex Mono",monospace',textTransform:'uppercase',letterSpacing:'.08em',color:'rgba(20,20,20,.5)' }}>Next Case Study</div>
        <a href="/case-studies/arnifi-motion" style={{ font:'700 28px "Archivo",sans-serif',letterSpacing:'-.01em',color:A }}>Arnifi Motion →</a>
      </div>
      <Footer />
    </>
  );
}

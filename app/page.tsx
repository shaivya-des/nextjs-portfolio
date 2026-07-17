'use client';
import { useEffect } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ProjectRow from '@/components/ProjectRow';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const PROJECTS = [
  {
    num: '01', title: 'HealOS', nature: 'AI healthcare operations platform',
    role: 'Lead Designer', year: '2026',
    imgSrc: '/assets/healos/dashboard-169.png', imgAlt: 'HealOS dashboard',
    overview: 'End-to-end redesign of an AI-powered healthcare operations platform — scheduling, claims, and clinical workflows unified for practice staff.',
    tools: 'Figma · Prototype · Videos', company: 'Attack Capital',
    href: '/case-studies/healos', defaultOpen: true,
  },
  {
    num: '02', title: 'LegalClerk', nature: 'Case management for injury law firms',
    role: 'Product Designer', year: '2026',
    imgSrc: '/assets/legalclerk/dashboard-169.png', imgAlt: 'LegalClerk dashboard',
    overview: 'Enterprise case management platform for personal injury law firms. An AI Clerk captures every intake call, qualifies leads, and routes them into the pipeline.',
    tools: 'Figma · Prototype', company: 'Attack Capital',
    href: '/case-studies/legalclerk',
  },
  {
    num: '03', title: 'OpenMic', nature: 'AI receptionist for healthcare practices',
    role: 'Product Designer', year: '2026',
    imgSrc: '/assets/openmic/crm-169.png', imgAlt: 'OpenMic CRM view',
    overview: 'An AI receptionist experience for healthcare practices — call handling, scheduling, and patient triage through conversational AI.',
    tools: 'Prototype', company: 'Attack Capital',
    href: '/case-studies/openmic',
  },
  {
    num: '04', title: 'SalesRoleplay', nature: 'AI sales training platform',
    role: 'Lead Designer', year: '2026',
    imgSrc: '/assets/salesroleplay/homepage-169.png', imgAlt: 'SalesRoleplay homepage',
    overview: 'An AI sales training tool — reps practice live roleplay calls against AI buyers and get scored, actionable feedback.',
    tools: 'Figma · Prototype', company: 'Attack Capital',
    href: '/case-studies/salesroleplay',
  },
  {
    num: '05', title: 'Arnifi Design System', nature: 'Scalable system, built from scratch',
    role: 'Product Designer', year: '2025',
    imgSrc: '/assets/arnifi-motion/poster.png', imgAlt: 'Arnifi Design System',
    overview: 'Five colour families, 624 tokens, and 1,100+ hand-built component variants — one visual language across product, ads, and video. 40% less design-to-dev friction.',
    tools: 'Figma library', company: 'Arnifi',
    href: '/case-studies/arnifi-design-system',
  },
  {
    num: '06', title: 'Arnifi Motion', nature: 'Marketing video & product storytelling',
    role: 'Motion + Product', year: '2025',
    imgSrc: '/assets/arnifi-motion/poster.png', imgAlt: 'Arnifi Motion poster',
    overview: 'Fifteen-plus product films for feature launches — a shared motion language that grew weekly impressions from 15,073 to 32,193.',
    tools: 'Videos · After Effects · Figma', company: 'Arnifi',
    href: '/case-studies/arnifi-motion',
  },
];

export default function HomePage() {
  useScrollReveal();

  useEffect(() => {
    // Intro overlay auto-removes via CSS animation
  }, []);

  return (
    <>
      {/* Intro overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 100, background: '#141414',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
        animation: 'introOut 1.5s cubic-bezier(0.76,0,0.24,1) forwards',
      }}>
        <div style={{
          font: '500 14px "IBM Plex Mono", monospace', textTransform: 'uppercase',
          letterSpacing: '0.22em', color: '#F2F0EA',
          animation: 'introName 1.5s ease forwards',
        }}>
          Shaivya Shashwat
        </div>
      </div>

      <Nav />

      {/* Hero */}
      <div style={{ position: 'relative', padding: '72px 40px 56px', borderBottom: '1px solid #141414', overflow: 'hidden' }}>
        <div className="dotted-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} />
        <h1 style={{
          position: 'relative', margin: 0,
          font: '900 132px/0.95 "Archivo", sans-serif',
          letterSpacing: '-0.035em', textTransform: 'uppercase',
          animation: 'riseIn 0.8s cubic-bezier(0.22,1,0.36,1) 1.25s both',
        }}>
          Systems,<br />Stories &amp;<br />
          <span style={{ color: '#B4451F' }}>AI Products</span>
        </h1>
        <div style={{
          position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 40, marginTop: 52, maxWidth: 960,
          animation: 'riseIn 0.8s cubic-bezier(0.22,1,0.36,1) 1.45s both',
        }}>
          <div style={{ font: '400 18px/1.55 "Archivo", sans-serif', color: 'rgba(20,20,20,0.78)' }}>
            I turn complex workflows into products people can actually use, four shipped AI products and a design system built from scratch, across healthcare, legal tech, and sales enablement.
          </div>
          <div style={{ font: '400 13px/1.8 "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.55)' }}>
            Currently, Attack Capital, New York<br />
            Previously, Arnifi, Dubai<br />
            Email, shaivya2003@gmail.com<br />
            Phone, +91 88004 05878
          </div>
        </div>
      </div>

      {/* Work index */}
      <div id="work">
        <div style={{
          display: 'grid', gridTemplateColumns: '64px 1fr 360px 200px 110px 60px',
          padding: '14px 40px', font: '500 11px "IBM Plex Mono", monospace',
          textTransform: 'uppercase', letterSpacing: '0.08em',
          color: 'rgba(20,20,20,0.5)', borderBottom: '1px solid #141414',
        }}>
          <div>No.</div><div>Project</div><div>Nature</div><div>Role</div><div>Year</div><div />
        </div>
        {PROJECTS.map((p) => (
          <ProjectRow key={p.num} {...p} />
        ))}
      </div>

      {/* Experience + About */}
      <div id="experience" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #141414' }}>
        <div data-reveal style={{ padding: '56px 40px', borderRight: '1px solid #141414', display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(20,20,20,0.5)' }}>Experience</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ font: '700 24px "Archivo", sans-serif' }}>Attack Capital, Product Designer</div>
            <div style={{ font: '400 12px "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.55)' }}>Dec 2025 / Present · New York</div>
            <div style={{ font: '400 15px/1.6 "Archivo", sans-serif', color: 'rgba(20,20,20,0.75)' }}>
              End-to-end UX for four AI-powered SaaS products across healthcare, legal tech, conversational AI, and sales enablement. Working directly with founders from concept to production.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ font: '700 24px "Archivo", sans-serif' }}>Arnifi, Product Designer</div>
            <div style={{ font: '400 12px "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.55)' }}>Oct 2024 / Dec 2025 · Dubai</div>
            <div style={{ font: '400 15px/1.6 "Archivo", sans-serif', color: 'rgba(20,20,20,0.75)' }}>
              Built the design system from scratch, refined core product UI, and produced motion graphics and marketing video that more than doubled weekly impressions.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ font: '700 18px "Archivo", sans-serif' }}>B.Tech, Computer Science, KIIT</div>
            <div style={{ font: '400 12px "IBM Plex Mono", monospace', color: 'rgba(20,20,20,0.55)' }}>2025 · Google UX Design Professional Certificate</div>
          </div>
        </div>
        <div data-reveal style={{ padding: '56px 40px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ font: '500 11px "IBM Plex Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(20,20,20,0.5)' }}>About</div>
          <div style={{ font: '400 20px/1.55 "Archivo", sans-serif', color: 'rgba(20,20,20,0.85)' }}>
            I believe a portfolio should behave like a well-made product. Every layout, transition, and detail here demonstrates the same systems thinking I bring to enterprise and AI product work.
          </div>
          <div style={{ font: '400 15px/1.65 "Archivo", sans-serif', color: 'rgba(20,20,20,0.7)' }}>
            Skilled in visual design, prototyping, and user research. I prototype fast with Figma, Claude, and Lovable to validate before engineering.
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            <a href="/assets/resume.pdf" download="Shaivya-Shashwat-Resume.pdf"
              className="btn-primary"
              style={{ font: '500 13px "IBM Plex Mono", monospace', color: '#F2F0EA', background: '#141414', padding: '14px 22px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Download resume ↓
            </a>
            <a href="mailto:shaivya2003@gmail.com" className="btn-outline"
              style={{ font: '500 13px "IBM Plex Mono", monospace', border: '1px solid #141414', padding: '13px 22px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Email me
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

'use client';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Placeholder from './Placeholder';

export default function HeroSection({ onSchedule }: { onSchedule: () => void }) {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) bgRef.current.style.transform = `translateY(${window.scrollY * 0.32}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" style={{ position: 'relative', height: 'clamp(480px,70vh,780px)', overflow: 'hidden', background: '#0A0A0A' }}>
      <div ref={bgRef} style={{ position: 'absolute', inset: '-18% 0 -18% 0', willChange: 'transform' }}>
        <Placeholder label="/assets/images/hero-cars.png" w={1920} h={1080} tone="dark" src="/assets/images/hero-cars.png" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg,rgba(0,0,0,0.82) 0%,rgba(0,0,0,0.52) 55%,rgba(0,0,0,0.2) 100%)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: '#D11220' }} />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: 'clamp(24px,5vw,80px)' }}>
        <div style={{ maxWidth: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <span style={{ color: '#D11220', fontSize: 16, letterSpacing: 2 }}>★★★★★</span>
            <span style={{ fontFamily: "'Barlow Condensed',sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase' }}>5-Star Rated · Woodland, CA</span>
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 'clamp(52px,8.5vw,108px)', lineHeight: 0.92, color: '#FFFFFF', margin: 0, letterSpacing: '0.01em' }}>
            Honest &amp; Reliable<br />
            <span style={{ color: '#D11220' }}>Auto Repair</span><br />
            in Woodland
          </h1>
          <p style={{ fontFamily: 'Inter,sans-serif', color: 'rgba(255,255,255,0.72)', fontSize: 'clamp(15px,1.6vw,18px)', marginTop: 22, marginBottom: 34, maxWidth: 480, lineHeight: 1.65 }}>
            Family-owned since 2018. Experienced mechanics providing transparent, quality auto care for all makes and models — domestic and foreign.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button
              onClick={onSchedule}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#D11220', color: '#ffffff', border: 'none', borderRadius: 4, padding: '15px 28px', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 200ms, transform 200ms', boxShadow: '0 6px 24px rgba(209,18,32,0.4)' }}
              onMouseEnter={e => { e.currentTarget.style.background='#A80E18'; e.currentTarget.style.transform='translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background='#D11220'; e.currentTarget.style.transform='translateY(0)'; }}>
              Schedule Service <ArrowUpRight size={16} />
            </button>
            <a href="tel:5308676430" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', color: '#ffffff', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: 4, padding: '15px 28px', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', transition: 'border-color 200ms' }}
              onMouseEnter={e => e.currentTarget.style.borderColor='#ffffff'}
              onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.5)'}>
              (530) 867-6430
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

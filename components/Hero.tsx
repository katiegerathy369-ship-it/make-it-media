'use client';
import { useEffect, useRef } from 'react';

const stars = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  dur: 2 + Math.random() * 4,
  delay: Math.random() * 5,
  size: Math.random() > 0.8 ? 3 : 2,
}));

export default function Hero() {
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current = {
        x: (e.clientX / innerWidth - 0.5) * 40,
        y: (e.clientY / innerHeight - 0.5) * 40,
      };
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${mouseRef.current.x * 0.6}px, ${mouseRef.current.y * 0.6}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${-mouseRef.current.x * 0.4}px, ${-mouseRef.current.y * 0.4}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      padding: '120px 24px 80px',
    }}>
      {/* Stars */}
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            '--dur': `${s.dur}s`,
            '--delay': `${s.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Orbs */}
      <div ref={orb1Ref} className="orb orb-lavender" style={{
        width: 600, height: 600, top: '-10%', right: '-5%',
        transition: 'transform 0.8s ease',
      }} />
      <div ref={orb2Ref} className="orb orb-blush" style={{
        width: 500, height: 500, bottom: '-10%', left: '-10%',
        transition: 'transform 0.8s ease',
      }} />
      <div className="orb orb-mint" style={{ width: 300, height: 300, top: '40%', left: '30%' }} />

      {/* Content */}
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <div className="tag fade-up" style={{ marginBottom: 28, animationDelay: '0.1s', opacity: 0 }}>
          ✦ AI-Powered Marketing Agency
        </div>

        <h1 style={{
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          marginBottom: 28,
        }}
          className="fade-up"
        >
          <span style={{ color: 'var(--text-primary)', display: 'block' }}>We Make</span>
          <span className="gradient-text" style={{ display: 'block' }}>Brands Move.</span>
        </h1>

        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          maxWidth: 560,
          margin: '0 auto 44px',
          fontWeight: 300,
        }}
          className="fade-up"
        >
          AI-powered content, strategy, and digital presence for founders and businesses ready to stop blending in and start leading.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }} className="fade-up">
          <a href="#contact" className="btn-glow" style={{ fontSize: 16 }}>
            Start a Project →
          </a>
          <a href="#work" className="btn-outline" style={{ fontSize: 16 }}>
            See Our Work
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: 48,
          justifyContent: 'center',
          marginTop: 72,
          flexWrap: 'wrap',
        }}
          className="fade-up"
        >
          {[
            { num: '50+', label: 'Brands Elevated' },
            { num: '3x', label: 'Avg. Engagement Growth' },
            { num: '100%', label: 'AI-Powered Workflow' },
          ].map(stat => (
            <div key={stat.num} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 36,
                fontWeight: 800,
                fontFamily: 'Syne, sans-serif',
                background: 'linear-gradient(135deg, var(--lavender), var(--blush))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{stat.num}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        color: 'var(--text-muted)',
        fontSize: 12,
        fontFamily: 'Syne, sans-serif',
        letterSpacing: '0.1em',
      }}>
        <span>SCROLL</span>
        <div style={{
          width: 1,
          height: 40,
          background: 'linear-gradient(to bottom, var(--lavender), transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </div>
    </section>
  );
}

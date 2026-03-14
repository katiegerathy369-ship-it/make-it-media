'use client';

const steps = [
  {
    num: '01',
    color: 'var(--lavender)',
    glow: 'rgba(167,139,250,0.15)',
    title: 'Discovery Call',
    desc: 'We start by understanding your brand, goals, and where you\'re at. No templates. We listen first so we can think strategically, not just execute.',
  },
  {
    num: '02',
    color: 'var(--blush)',
    glow: 'rgba(253,164,175,0.15)',
    title: 'Strategy & Roadmap',
    desc: 'Based on your goals, we map out a clear action plan — what channels, what content, what tools, and what timeline. You see the full picture before we start.',
  },
  {
    num: '03',
    color: 'var(--mint)',
    glow: 'rgba(110,231,183,0.15)',
    title: 'Build & Launch',
    desc: 'We build fast. Whether it\'s a website, content system, or full campaign — we move with urgency and communicate clearly throughout.',
  },
  {
    num: '04',
    color: 'var(--sky)',
    glow: 'rgba(125,211,252,0.15)',
    title: 'Grow & Optimise',
    desc: 'Once live, we track what\'s working and iterate. We\'re not a set-and-forget agency — we stay in the results with you.',
  },
];

export default function Process() {
  return (
    <section id="process" style={{
      padding: '100px 24px',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(to bottom, transparent, rgba(13,11,30,0.5), transparent)',
    }}>
      <div className="orb orb-sky" style={{ width: 350, height: 350, top: '30%', left: '-5%', opacity: 0.35 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="tag" style={{ marginBottom: 20 }}>✧ How It Works</div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Simple Process,{' '}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 480, margin: '0 auto' }}>
            No fluff, no agency runaround. Here's exactly how we work.
          </p>
        </div>

        <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="glass-card"
              style={{
                borderRadius: 24,
                padding: '36px 28px',
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'center',
              }}
            >
              {/* Top glow */}
              <div style={{
                position: 'absolute',
                top: -40,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: step.glow,
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }} />

              {/* Number */}
              <div style={{
                fontSize: 56,
                fontWeight: 800,
                fontFamily: 'Syne, sans-serif',
                color: step.color,
                opacity: 0.15,
                lineHeight: 1,
                marginBottom: -8,
              }}>{step.num}</div>

              <div style={{
                width: 48,
                height: 48,
                borderRadius: 50,
                background: step.glow,
                border: `1px solid ${step.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: 18,
                fontWeight: 800,
                color: step.color,
                fontFamily: 'Syne, sans-serif',
              }}>{parseInt(step.num)}</div>

              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>
                {step.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.75 }}>
                {step.desc}
              </p>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div style={{
                  display: 'none', // hidden on mobile, show on desktop via grid
                }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

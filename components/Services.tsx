'use client';

const services = [
  {
    icon: '✦',
    color: 'var(--lavender)',
    glow: 'rgba(167,139,250,0.15)',
    title: 'AI Content Strategy',
    desc: 'We build content engines powered by AI — from brand voice development to full publishing workflows that scale without the burnout.',
    tags: ['Content Calendar', 'Brand Voice', 'AI Workflows'],
  },
  {
    icon: '◈',
    color: 'var(--blush)',
    glow: 'rgba(253,164,175,0.15)',
    title: 'Social Media Management',
    desc: 'Platform-native content that builds communities. We manage your presence across Instagram, TikTok, and LinkedIn so you don\'t have to.',
    tags: ['Instagram', 'TikTok', 'LinkedIn'],
  },
  {
    icon: '⬡',
    color: 'var(--mint)',
    glow: 'rgba(110,231,183,0.15)',
    title: 'Web Design & Dev',
    desc: 'High-converting websites and landing pages built with Next.js. Fast, beautiful, and built to turn visitors into leads.',
    tags: ['Next.js', 'Conversion', 'Landing Pages'],
  },
  {
    icon: '◎',
    color: 'var(--sky)',
    glow: 'rgba(125,211,252,0.15)',
    title: 'Brand Identity',
    desc: 'From logo to full visual system — we craft brand identities that are unmistakable, ownable, and built to last.',
    tags: ['Logo', 'Visual Identity', 'Guidelines'],
  },
  {
    icon: '✧',
    color: 'var(--peach)',
    glow: 'rgba(253,186,116,0.15)',
    title: 'Lead Generation',
    desc: 'Automated funnels, email sequences, and nurture campaigns. We connect your marketing to real business outcomes.',
    tags: ['Funnels', 'Email', 'Automation'],
  },
  {
    icon: '◇',
    color: 'var(--lilac)',
    glow: 'rgba(232,121,249,0.15)',
    title: 'AI Consulting',
    desc: 'Future-proof your business with AI. We audit your workflows, identify opportunities, and implement tools that give you an edge.',
    tags: ['Workflow Audit', 'Implementation', 'Training'],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div className="orb orb-lavender" style={{ width: 400, height: 400, top: '10%', left: '-10%', opacity: 0.5 }} />
      <div className="orb orb-mint" style={{ width: 350, height: 350, bottom: '10%', right: '-5%', opacity: 0.4 }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="tag" style={{ marginBottom: 20 }}>◈ What We Do</div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Everything Your Brand{' '}
            <span className="gradient-text">Needs to Grow</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 500, margin: '0 auto' }}>
            We combine human creativity with AI precision to deliver results that actually move the needle.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 20,
        }}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className="glass-card"
              style={{
                borderRadius: 20,
                padding: 32,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              {/* Glow accent */}
              <div style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: s.glow,
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }} />

              <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: s.glow,
                border: `1px solid ${s.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                color: s.color,
                marginBottom: 20,
              }}>{s.icon}</div>

              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>
                {s.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15, marginBottom: 20 }}>
                {s.desc}
              </p>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {s.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    background: `${s.color}12`,
                    border: `1px solid ${s.color}25`,
                    color: s.color,
                    fontSize: 12,
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 500,
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

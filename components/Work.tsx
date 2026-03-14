'use client';
import { useState } from 'react';

const projects = [
  {
    title: 'Position Ready Finance',
    category: 'Web Design & Dev',
    desc: 'Full website build for a veteran-owned Australian mortgage brokerage. Next.js, Tailwind, Cal.com booking integration, deployed to Netlify.',
    color: 'var(--sky)',
    glow: 'rgba(125,211,252,0.2)',
    tags: ['Next.js', 'Tailwind', 'Netlify'],
    emoji: '🏠',
    result: '+180% inbound leads',
  },
  {
    title: 'Walker\'s Landing Georgia',
    category: 'Real Estate Marketing',
    desc: 'International investor landing page for a 159-unit townhome development. Multilingual (4 languages), interactive site plan, lead automation.',
    color: 'var(--lavender)',
    glow: 'rgba(167,139,250,0.2)',
    tags: ['Multilingual', 'Lead Gen', 'Zapier'],
    emoji: '🏙️',
    result: 'International investor reach',
  },
  {
    title: 'Prestige Car & Aircraft Detailing',
    category: 'Brand & Web',
    desc: 'Full brand rebuild and website for a premium detailing business in North Brisbane. Secured digital assets, resolved developer conflict, launched clean subdomain.',
    color: 'var(--blush)',
    glow: 'rgba(253,164,175,0.2)',
    tags: ['Branding', 'HTML/CSS', 'cPanel'],
    emoji: '✨',
    result: 'Premium positioning achieved',
  },
  {
    title: 'Down to Health',
    category: 'Brand & Content',
    desc: 'Naturopath clinic brand built for the online space — visual identity, content strategy, GoHighLevel CRM setup, and social media presence.',
    color: 'var(--mint)',
    glow: 'rgba(110,231,183,0.2)',
    tags: ['GoHighLevel', 'Branding', 'Content'],
    emoji: '🌿',
    result: 'Clinic launched online',
  },
];

export default function Work() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="work" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-blush" style={{ width: 400, height: 400, top: '20%', right: '-5%', opacity: 0.4 }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="tag" style={{ marginBottom: 20 }}>◇ Recent Work</div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Results We're{' '}
            <span className="gradient-text-alt">Proud Of</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 480, margin: '0 auto' }}>
            Real brands, real outcomes. Here's some of what we've built.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="glass-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                borderRadius: 24,
                padding: 32,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                borderColor: hovered === i ? `${p.color}40` : 'var(--border)',
              }}
            >
              {/* Background glow on hover */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: p.glow,
                opacity: hovered === i ? 1 : 0,
                transition: 'opacity 0.4s ease',
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Category */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 20,
                }}>
                  <span style={{
                    fontSize: 12,
                    fontFamily: 'Syne, sans-serif',
                    color: p.color,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}>{p.category}</span>
                  <span style={{ fontSize: 28 }}>{p.emoji}</span>
                </div>

                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
                  {p.desc}
                </p>

                {/* Result pill */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 8,
                  background: `${p.color}18`,
                  border: `1px solid ${p.color}30`,
                  color: p.color,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: 'Syne, sans-serif',
                  marginBottom: 16,
                }}>
                  ↑ {p.result}
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '3px 8px',
                      borderRadius: 6,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)',
                      fontSize: 11,
                      fontFamily: 'Syne, sans-serif',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

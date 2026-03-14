'use client';

const values = [
  { icon: '⚡', label: 'Speed Without Sacrifice', color: 'var(--peach)' },
  { icon: '🤖', label: 'AI-First Thinking', color: 'var(--lavender)' },
  { icon: '🎯', label: 'Outcome Obsessed', color: 'var(--mint)' },
  { icon: '🌍', label: 'Location Independent', color: 'var(--sky)' },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-lilac" style={{ width: 400, height: 400, top: '20%', right: '-10%', opacity: 0.3 }} />
      <div className="orb orb-lavender" style={{ width: 300, height: 300, bottom: '10%', left: '-5%', opacity: 0.3 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: 60,
          alignItems: 'center',
        }}>
          {/* Left: Text */}
          <div>
            <div className="tag" style={{ marginBottom: 24 }}>✦ About Us</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 50px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 24, lineHeight: 1.15 }}>
              Built in Bali,<br />
              <span className="gradient-text">Wired for the World</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
              Make It Media is an AI-powered marketing and content agency founded by Kate Gerathy — a naturopath-turned-digital-strategist with 8+ years of expertise, a background building 80k+ social followings, and a genuine obsession with how AI is changing what's possible for brands.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.8, marginBottom: 36 }}>
              We work with founders, service businesses, and ambitious brands who are done with average results. We're not a big agency. We're lean, fast, and deeply invested in making your brand actually work.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {values.map(v => (
                <div key={v.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  fontSize: 13,
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 500,
                  color: v.color,
                }}>
                  <span>{v.icon}</span>
                  <span>{v.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual card */}
          <div style={{ position: 'relative' }}>
            <div className="glass-card float" style={{
              borderRadius: 28,
              padding: 40,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(167,139,250,0.08), rgba(253,164,175,0.06))',
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🌺</div>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Kate Gerathy</h3>
                <p style={{ color: 'var(--lavender)', fontSize: 14, fontFamily: 'Syne, sans-serif', fontWeight: 500, marginBottom: 20 }}>
                  Founder & Lead Strategist
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
                  BHSc Naturopath · Content Strategist · AI Builder · Based in Bali 🌴
                </p>

                <div style={{ display: 'flex', gap: 16 }}>
                  {[
                    { n: '8+', l: 'Years Expertise' },
                    { n: '80k', l: 'Social Following Built' },
                    { n: '50+', l: 'Clients Served' },
                  ].map(s => (
                    <div key={s.n} style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{
                        fontSize: 22,
                        fontWeight: 800,
                        fontFamily: 'Syne, sans-serif',
                        background: 'linear-gradient(135deg, var(--lavender), var(--blush))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}>{s.n}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: 11, lineHeight: 1.4 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div style={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--lavender), var(--blush))',
              opacity: 0.4,
              filter: 'blur(20px)',
            }} />
          </div>
        </div>
      </div>
    </section>
  );
}

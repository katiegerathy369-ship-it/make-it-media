'use client';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', business: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ padding: '100px 24px 60px', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-lavender" style={{ width: 500, height: 500, top: '-20%', left: '20%', opacity: 0.3 }} />
      <div className="orb orb-blush" style={{ width: 400, height: 400, bottom: '-10%', right: '-5%', opacity: 0.25 }} />

      <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="tag" style={{ marginBottom: 20 }}>✦ Let's Work Together</div>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Ready to{' '}
            <span className="gradient-text">Make It?</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 18, maxWidth: 460, margin: '0 auto' }}>
            Tell us about your brand and what you're trying to achieve. We'll come back to you within 24 hours.
          </p>
        </div>

        {/* Form */}
        <div className="glass-card" style={{ borderRadius: 28, padding: '48px 40px', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(167,139,250,0.05), rgba(253,164,175,0.04))',
            pointerEvents: 'none',
          }} />

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>🌟</div>
              <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                Thanks for reaching out — we'll be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                {[
                  { key: 'name', label: 'Your Name', placeholder: 'Kate Smith', type: 'text' },
                  { key: 'email', label: 'Email Address', placeholder: 'kate@brand.com', type: 'email' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{
                      display: 'block',
                      fontSize: 13,
                      fontFamily: 'Syne, sans-serif',
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                      marginBottom: 8,
                      letterSpacing: '0.04em',
                    }}>{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      required
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        fontSize: 15,
                        fontFamily: 'DM Sans, sans-serif',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={e => (e.target.style.borderColor = 'var(--lavender)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{
                  display: 'block',
                  fontSize: 13,
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginBottom: 8,
                  letterSpacing: '0.04em',
                }}>Your Business</label>
                <input
                  type="text"
                  placeholder="What does your business do?"
                  value={form.business}
                  onChange={e => setForm(p => ({ ...p, business: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontSize: 15,
                    fontFamily: 'DM Sans, sans-serif',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.target.style.borderColor = 'var(--lavender)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </div>

              <div style={{ marginBottom: 28 }}>
                <label style={{
                  display: 'block',
                  fontSize: 13,
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginBottom: 8,
                  letterSpacing: '0.04em',
                }}>Tell Us More</label>
                <textarea
                  placeholder="What are you trying to achieve? What's not working right now?"
                  rows={4}
                  required
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontSize: 15,
                    fontFamily: 'DM Sans, sans-serif',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.target.style.borderColor = 'var(--lavender)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </div>

              <button
                type="submit"
                className="btn-glow"
                style={{ width: '100%', fontSize: 16, opacity: loading ? 0.7 : 1 }}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message ✦'}
              </button>
            </form>
          )}
        </div>

        {/* Alt contact */}
        <div style={{ textAlign: 'center', marginTop: 32, color: 'var(--text-muted)', fontSize: 14 }}>
          Prefer to email directly?{' '}
          <a
            href="mailto:hello@makeitmedia.co"
            style={{ color: 'var(--lavender)', textDecoration: 'none', fontWeight: 500 }}
          >hello@makeitmedia.co</a>
        </div>
      </div>
    </section>
  );
}

'use client';
export default function Footer() {
  return (
    <footer style={{
      padding: '40px 24px',
      borderTop: '1px solid var(--border)',
      position: 'relative',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #a78bfa, #fda4af)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 800,
            color: '#fff',
            fontFamily: 'Syne, sans-serif',
          }}>M</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15, color: 'var(--text-secondary)' }}>
            Make It Media
          </span>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          © {new Date().getFullYear()} Make It Media · Built in Bali 🌺
        </p>

        <div style={{ display: 'flex', gap: 20 }}>
          {['Instagram', 'TikTok', 'LinkedIn'].map(s => (
            <a
              key={s}
              href="#"
              style={{
                color: 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: 13,
                fontFamily: 'Syne, sans-serif',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--lavender)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

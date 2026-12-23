import { Link } from 'react-router-dom';

const quickItems = [
  {
    title: 'Admission',
    to: '/contact',
    iconColor: '#2563EB',
    bgColor: 'rgba(134, 41, 174, 0.08)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    title: 'Training & Placement',
    to: '/about',
    iconColor: '#18AEBF',
    bgColor: 'rgba(24, 174, 191, 0.08)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18AEBF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: 'Objective',
    to: '/objective',
    iconColor: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.08)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
  },
  {
    title: 'Labs',
    to: '/about',
    iconColor: '#2563EB',
    bgColor: 'rgba(134, 41, 174, 0.08)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function QuickActionsStrip() {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        marginTop: '-45px',
        marginBottom: '40px',
      }}
    >
      <div className="container">
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            borderRadius: '24px',
            boxShadow: '0 15px 40px rgba(15, 23, 42, 0.08)',
            border: '1px solid rgba(124, 58, 237, 0.08)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            position: 'relative',
          }}
          className="quick-actions-bar"
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #7C3AED, #2563EB, #22D3EE)', zIndex: 2 }} />

          {quickItems.map(({ title, to, icon }, idx) => (
            <Link
              key={idx}
              to={to}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '26px 18px',
                textDecoration: 'none',
                background: 'transparent',
                color: '#0F172A',
                borderRight: idx === quickItems.length - 1 ? 'none' : '1px solid rgba(124, 58, 237, 0.08)',
                transition: 'all 350ms ease',
              }}
              className="quick-action-item"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(37, 99, 235, 0.03)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                const badge = e.currentTarget.querySelector('.quick-action-badge');
                if (badge) {
                  badge.style.background = 'linear-gradient(135deg, #2563EB, #22D3EE)';
                  badge.style.transform = 'rotate(10deg)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'none';
                const badge = e.currentTarget.querySelector('.quick-action-badge');
                if (badge) {
                  badge.style.background = 'linear-gradient(135deg, #7C3AED, #2563EB)';
                  badge.style.transform = 'none';
                }
              }}
            >
              {/* Icon Container (56px, 16px radius, white icons) */}
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #7C3AED, #2563EB)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                  boxShadow: '0 12px 25px rgba(37, 99, 235, 0.25)',
                  transition: 'all 350ms ease',
                  flexShrink: 0,
                  color: '#FFFFFF',
                }}
                className="quick-action-badge"
              >
                <div style={{ filter: 'brightness(0) invert(1)' }}>{icon}</div>
              </div>

              {/* Title Text */}
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  textAlign: 'center',
                  lineHeight: '1.35',
                  color: '#0F172A',
                }}
              >
                {title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .quick-actions-bar {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .quick-action-item {
            padding: 18px 12px !important;
            border-bottom: 1px solid #E5E7EB !important;
            border-right: 1px solid #E5E7EB !important;
          }
          .quick-action-item:nth-child(2n) {
            border-right: none !important;
          }
          .quick-action-item:nth-child(3),
          .quick-action-item:nth-child(4) {
            border-bottom: none !important;
          }
        }
      `}</style>
    </div>
  );
}

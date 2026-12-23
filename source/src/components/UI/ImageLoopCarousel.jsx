import { useState } from 'react';
import { createPortal } from 'react-dom';

// 5 user-provided cybersecurity visual items matching Department Objectives theme
const FLAG_LOOP_ITEMS = [
  {
    id: 1,
    src: 'images/loop images/cyber_lock_orbit.jpg',
    title: 'Cyber Defense',
    code: 'DEFENSE',
    color: '#2563EB',
    shadowColor: 'rgba(37, 99, 235, 0.25)',
  },
  {
    id: 2,
    src: 'images/loop images/cyber_security_neon.jpg',
    title: 'Network Guard',
    code: 'NETWORK',
    color: '#18AEBF',
    shadowColor: 'rgba(24, 174, 191, 0.25)',
  },
  {
    id: 3,
    src: 'images/loop images/ethical_hacker_concept.jpg',
    title: 'Ethical Hacking',
    code: 'HACKING',
    color: '#8629AE',
    shadowColor: 'rgba(134, 41, 174, 0.25)',
  },
  {
    id: 4,
    src: 'images/loop images/vulnerability_bug_analysis.jpg',
    title: 'Bug Bounty',
    code: 'VAPT',
    color: '#1D4ED8',
    shadowColor: 'rgba(29, 78, 216, 0.25)',
  },
  {
    id: 5,
    src: 'images/loop images/access_denied_security.jpg',
    title: 'Access Control',
    code: 'SECURITY',
    color: '#0F172A',
    shadowColor: 'rgba(15, 23, 42, 0.25)',
  },
];

export default function ImageLoopCarousel() {
  const [activeModalImage, setActiveModalImage] = useState(null);

  // Quadruple the 5 items for seamless 60fps continuous infinite loop
  const loopTrackItems = [
    ...FLAG_LOOP_ITEMS,
    ...FLAG_LOOP_ITEMS,
    ...FLAG_LOOP_ITEMS,
    ...FLAG_LOOP_ITEMS,
  ];

  return (
    <section
      className="flag-loop-section reveal"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '36px 0',
        background: '#FFFFFF',
        borderTop: '1px solid #E2E8F0',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      {/* Soft edge fade overlays blending to white */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: '120px',
          background: 'linear-gradient(90deg, #FFFFFF 0%, transparent 100%)',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '120px',
          background: 'linear-gradient(270deg, #FFFFFF 0%, transparent 100%)',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      />

      {/* Continuous Marquee Track */}
      <div
        className="flag-marquee-wrapper"
        style={{
          width: '100%',
          overflow: 'hidden',
          padding: '16px 0 20px',
        }}
      >
        <div
          className="flag-marquee-track"
          style={{
            display: 'flex',
            gap: '24px',
            width: 'max-content',
            animation: 'flagLoopScroll 25s linear infinite',
          }}
        >
          {loopTrackItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flag-loop-card obj-card-style"
              onClick={() => setActiveModalImage(item)}
              style={{
                '--accent-color': item.color,
                '--hover-shadow': item.shadowColor,
                flex: '0 0 170px',
                height: '195px',
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '18px 14px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                userSelect: 'none',
                position: 'relative',
              }}
            >
              {/* Image Badge */}
              <div
                className="flag-image-badge"
                style={{
                  width: '88px',
                  height: '54px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  marginBottom: '12px',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.1)',
                  border: '1px solid #E2E8F0',
                  background: '#0F172A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.35s ease',
                }}
              >
                <img
                  src={item.src}
                  alt={item.title || "Cyber Security Department Event & Activity Photo"}
                  title={item.title || "Department Activity Showcase"}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                  }}
                  onError={(e) => {
                    e.target.src = 'images/loop images/cyber_lock_orbit.jpg';
                  }}
                />
              </div>

              {/* Title */}
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.92rem',
                  fontWeight: '700',
                  color: '#0F172A',
                  lineHeight: '1.25',
                  marginBottom: '4px',
                  letterSpacing: '-0.01em',
                }}
              >
                {item.title}
              </div>

              {/* Code Subtext */}
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  color: item.color,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {item.code}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Rendered via Portal */}
      {activeModalImage && createPortal(
        <div
          onClick={() => setActiveModalImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 999999,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            boxSizing: 'border-box',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '850px',
              maxHeight: '85vh',
              width: '90%',
              background: '#0F172A',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(37, 99, 235, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
            <button
              onClick={() => setActiveModalImage(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                zIndex: 10,
              }}
              title="Close View"
            >
              ✕
            </button>

            <div style={{ width: '100%', padding: '24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={activeModalImage.src}
                alt={activeModalImage.title || "Cyber Security Department Activity Photo"}
                title={activeModalImage.title || "Department Activity Preview"}
                style={{
                  maxWidth: '100%',
                  maxHeight: '62vh',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                  display: 'block',
                }}
              />
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFFFFF', margin: 0, fontFamily: 'var(--font-display)' }}>
                  {activeModalImage.title}
                </h3>
                <div style={{ fontSize: '0.8rem', color: activeModalImage.color, fontWeight: '700', marginTop: '4px', letterSpacing: '0.1em' }}>
                  {activeModalImage.code}
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>{`
        @keyframes flagLoopScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .flag-marquee-wrapper:hover .flag-marquee-track {
          animation-play-state: paused !important;
        }
        
        /* Department Objectives Card Style with Tilt Hover */
        .obj-card-style:hover {
          transform: translateY(-8px) rotate(-2.5deg) scale(1.04) !important;
          background: #FFFFFF !important;
          border-color: var(--accent-color) !important;
          box-shadow: 0 16px 36px var(--hover-shadow), 0 0 15px rgba(37, 99, 235, 0.12) !important;
        }
        .obj-card-style:hover .flag-image-badge {
          transform: scale(1.06);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25) !important;
        }
      `}</style>
    </section>
  );
}

import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_INFO } from '../../data/departmentData';

const HERO_PHOTOS = [
  {
    src: '/images/banner/banner1.jpg',
    alt: 'EASC Department of Computer Science with Cyber Security student activities and academic celebration',
  },
  {
    src: '/images/banner/banner2.jpg',
    alt: 'Erode Arts and Science College Cyber Security interactive learning and student community',
  },
  {
    src: '/images/labs/cyber-security-lab.jpg',
    alt: 'Dedicated Cyber Security Laboratory at Erode Arts and Science College',
  },
  {
    src: '/images/banner/banner3.jpg',
    alt: 'Erode Arts and Science College Cyber Security students and faculty workshop gathering',
  },
  {
    src: '/images/banner/banner4.jpg',
    alt: 'EASC Cyber Security academic seminar and department event',
  },
];

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_PHOTOS[activeIdx];
  const heroRef = useRef(null);

  useEffect(() => {
    HERO_PHOTOS.forEach((photo) => {
      const preload = new window.Image();
      preload.src = photo.src;
    });

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero="badge"]', { y: 16, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' })
        .from('[data-hero="title"]', { y: 26, opacity: 0, duration: 0.72, clearProps: 'transform,opacity' }, '-=0.3')
        .from('[data-hero="desc"]', { y: 18, opacity: 0, duration: 0.6, clearProps: 'transform,opacity' }, '-=0.45')
        .from('[data-hero="actions"]', { y: 16, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, '-=0.4')
        .from('[data-hero="fact"]', { y: 14, opacity: 0, duration: 0.45, stagger: 0.08, clearProps: 'transform,opacity' }, '-=0.35')
        .from('[data-hero="media"]', { y: 22, opacity: 0, scale: 0.98, duration: 0.75, clearProps: 'transform,opacity' }, 0.15);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Department Overview Hero"
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #D1CBD8',
        padding: '28px 0 32px',
      }}
    >
      <div className="container">
        <div className="editorial-hero-grid">
          {/* Left Column: Editorial Academic Copy */}
          <div>
            <div
              data-hero="badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 14px',
                borderRadius: '999px',
                backgroundColor: '#F3E8FF',
                color: '#6B21A8',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                marginBottom: '20px',
              }}
            >
              <span>Erode Arts and Science College · Cyber Security Wing</span>
            </div>

            <h1
              data-hero="title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.05rem, 3.6vw, 3rem)',
                fontWeight: 700,
                color: '#18151F',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '18px',
              }}
            >
              Department of Computer Science with{' '}
              <span style={{ color: '#9333EA' }}>Cyber Security</span>
            </h1>

            <p
              data-hero="desc"
              style={{
                fontSize: '1.03rem',
                color: '#55515D',
                lineHeight: 1.68,
                marginBottom: '22px',
              }}
            >
              Advancing undergraduate cybersecurity education in Erode through rigorous computer science
              foundations, dedicated security laboratories, ethical hacking practice, and industry-aligned
              mentorship.
            </p>

            {/* Primary Actions */}
            <div data-hero="actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
              <Link to="/objective" className="btn btn-primary">
                <span>Explore B.Sc Cyber Security</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Admissions &amp; Contact</span>
              </Link>
            </div>

            {/* Grounded Academic Fact Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '16px',
                paddingTop: '22px',
                borderTop: '1px solid #D1CBD8',
              }}
              className="hero-facts-strip"
            >
              <div data-hero="fact">
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B21A8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Programme
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#18151F', marginTop: '3px' }}>
                  B.Sc (3 Years)
                </div>
              </div>
              <div data-hero="fact">
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B21A8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Lab Systems
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#18151F', marginTop: '3px' }}>
                  40 Core i5 Nodes
                </div>
              </div>
              <div data-hero="fact">
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B21A8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Campus
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#18151F', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} color="#9333EA" />
                  <span>{SITE_INFO.city}, TN</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Scrolling Editorial Photograph Frame (Clean, No Hover or White Flash) */}
          <div data-hero="media" className="hero-media-col">
            <div
              className="dept-panel hero-media-frame"
              style={{
                backgroundColor: '#F8F7FA',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width="720"
                  height="480"
                  fetchPriority="high"
                  decoding="sync"
                  initial={{ x: '100%' }}
                  animate={{ x: '0%' }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .editorial-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
          gap: 28px;
          align-items: stretch;
        }
        .hero-media-col {
          display: flex;
          align-items: stretch;
          min-width: 0;
        }
        .hero-media-frame {
          width: 100%;
          height: 100%;
          min-height: 410px;
        }
        @media (max-width: 960px) {
          .editorial-hero-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
          .hero-media-frame {
            min-height: 260px;
            aspect-ratio: 16 / 10;
            height: auto;
          }
        }
        @media (max-width: 540px) {
          .hero-facts-strip {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}

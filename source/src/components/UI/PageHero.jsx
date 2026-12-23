import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function PageHero({
  title,
  badge,
  subtitle,
  breadcrumb = 'Home',
  breadcrumbPath = '/',
  breadcrumbs = null,
  children,
}) {
  const crumbs =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? breadcrumbs
      : [
          { label: breadcrumb, to: breadcrumbPath },
          { label: title, to: null },
        ];

  return (
    <section
      aria-label="Page Header"
      style={{
        backgroundColor: '#F8F7FA',
        borderBottom: '1px solid #D1CBD8',
        padding: '30px 0 28px',
      }}
    >
      <div className="container">
        {/* Semantic Breadcrumb Navigation */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{ marginBottom: '14px' }}
        >
          <ol
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px',
              fontSize: '0.82rem',
              color: '#55515D',
            }}
          >
            {crumbs.map((c, idx) => (
              <li key={c.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {idx > 0 && <ChevronRight size={14} color="#9333EA" aria-hidden="true" />}
                {c.to ? (
                  <Link
                    to={c.to}
                    style={{ color: '#6B21A8', fontWeight: 600, textDecoration: 'none' }}
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" style={{ color: '#18151F', fontWeight: 600 }}>
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
          style={{ maxWidth: '760px' }}
        >
          {badge && (
            <div className="section-label" style={{ marginBottom: '8px' }}>
              {badge}
            </div>
          )}

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
              fontWeight: 700,
              color: '#18151F',
              lineHeight: 1.15,
              marginBottom: subtitle ? '12px' : 0,
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              style={{
                fontSize: '1.02rem',
                color: '#55515D',
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}

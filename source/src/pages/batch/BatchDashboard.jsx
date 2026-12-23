import { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import PageHero from '../../components/UI/PageHero';
import SeoHead from '../../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../../hooks/useGsapScrollAnimations';
import { BATCHES } from './batchData';

const TOTAL_STUDENTS = BATCHES.reduce((sum, b) => sum + b.students.length, 0);

function StudentAvatar({ photo, name }) {
  const [imgErr, setImgErr] = useState(false);
  const initials = name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      style={{
        width: '76px',
        height: '76px',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '1px solid #D1CBD8',
        boxShadow: '0 2px 8px rgba(24, 21, 31, 0.035)',
        margin: '0 auto 12px',
        backgroundColor: '#F3E8FF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {photo && !imgErr ? (
        <img
          src={photo}
          alt={name}
          width="76"
          height="76"
          loading="lazy"
          decoding="async"
          onError={() => setImgErr(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 25%',
            filter: 'contrast(1.04) saturate(1.05)',
            imageRendering: '-webkit-optimize-contrast',
          }}
        />
      ) : (
        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#6B21A8' }}>{initials}</span>
      )}
    </div>
  );
}

export default function BatchDashboard() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);
  const [search, setSearch] = useState('');

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return BATCHES.flatMap((b) =>
      b.students
        .filter((s) => s.name.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q))
        .map((s) => ({ ...s, batchYear: b.year, batchLabel: b.label }))
    );
  }, [search]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Student Batch Directory (2022–2026) | Erode Arts Cyber Security"
        description="Explore student cohorts and academic directories from Batch 2022 to Batch 2026 in the Department of Computer Science with Cyber Security at Erode Arts and Science College (EASC), Erode."
        keywords="Erode Arts Cyber Security Batch, EASC Student Directory, B.Sc Cyber Security Batches Erode"
        path="/batch"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Batch Directory', to: '/batch' },
        ]}
      />

      <PageHero
        badge="Student Directory"
        title="Academic Batches (2022–2026)"
        subtitle="Explore student cohorts across all undergraduate years of B.Sc Computer Science with Cyber Security."
      >
        <div style={{ maxWidth: '460px', marginTop: '20px', position: 'relative' }}>
          <label htmlFor="batch-global-search" className="sr-only">
            Search students across all batches
          </label>
          <Search
            size={16}
            color="#55515D"
            aria-hidden="true"
            style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            id="batch-global-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students by name or register number..."
            style={{
              width: '100%',
              padding: '12px 38px 12px 40px',
              borderRadius: '10px',
              border: '1px solid #D1CBD8',
              backgroundColor: '#FFFFFF',
              color: '#18151F',
              fontSize: '0.92rem',
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear student search"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#55515D',
                cursor: 'pointer',
                display: 'flex',
                padding: '4px',
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="container">
          {/* Summary Bar */}
          <div data-gsap="stagger" className="batch-summary-grid" style={{ marginBottom: '32px' }}>
            {[
              { value: BATCHES.filter((b) => !b.comingSoon).length, label: 'Active Cohorts' },
              { value: TOTAL_STUDENTS, label: 'Enrolled Student Records' },
              { value: '2022–2026', label: 'Academic Span' },
              { value: 'B.Sc (3 Yrs)', label: 'Degree Programme' },
            ].map((item) => (
              <div
                key={item.label}
                data-gsap-item
                className="dept-panel"
                style={{
                  backgroundColor: '#F8F7FA',
                  padding: '20px',
                  height: '100%',
                }}
              >
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', fontWeight: 700, color: '#18151F' }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#55515D', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '4px' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {search.trim() ? (
            <div>
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h2 style={{ fontSize: '1.25rem' }}>
                  {searchResults.length} {searchResults.length === 1 ? 'student' : 'students'} found
                </h2>
                <span style={{ fontSize: '0.88rem', color: '#55515D' }}>for &ldquo;{search}&rdquo;</span>
              </div>

              {searchResults.length > 0 && (
                <div className="batch-search-grid">
                  {searchResults.map((s) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      whileHover={{ y: -3 }}
                    >
                      <Link
                        to={`/batch/${s.batchYear}`}
                        className="academic-card"
                        style={{ padding: '18px 14px', textAlign: 'center', display: 'block' }}
                      >
                        <StudentAvatar photo={s.photo} name={s.name} />
                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#18151F', marginBottom: '3px' }}>
                          {s.name}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#55515D', marginBottom: '8px', fontFamily: 'monospace' }}>
                          {s.regNo}
                        </div>
                        <span className="tag-pill tag-pill-purple" style={{ fontSize: '0.7rem' }}>
                          {s.batchLabel}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="section-header" style={{ marginBottom: '28px' }}>
                <div data-gsap="text" className="section-label">Cohorts</div>
                <h2 data-gsap="heading">All Academic Batches</h2>
              </div>

              <div data-gsap="stagger" className="batch-cards-grid">
                {BATCHES.map((batch) => (
                  <motion.div
                    key={batch.id}
                    data-gsap-item
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex' }}
                  >
                    <Link
                      to={`/batch/${batch.year}`}
                      className="academic-card"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '26px',
                        width: '100%',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span className="tag-pill tag-pill-purple">{batch.academicYear}</span>
                          {batch.comingSoon && <span className="tag-pill">Upcoming</span>}
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '8px' }}>
                          {batch.label}
                        </h3>
                        <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>{batch.description}</p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid #D1CBD8' }}>
                        <span style={{ fontWeight: 700, color: '#18151F', fontSize: '0.92rem' }}>
                          {batch.comingSoon ? 'Enrollment Pending' : `${batch.students.length} Students`}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem', fontWeight: 600, color: '#9333EA' }}>
                          <span>View Directory</span>
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .batch-summary-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .batch-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: stretch;
        }
        .batch-search-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          align-items: stretch;
        }
        @media (max-width: 1024px) {
          .batch-cards-grid { grid-template-columns: repeat(2, 1fr); }
          .batch-search-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 680px) {
          .batch-summary-grid { grid-template-columns: repeat(2, 1fr); }
          .batch-cards-grid { grid-template-columns: 1fr; }
          .batch-search-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}

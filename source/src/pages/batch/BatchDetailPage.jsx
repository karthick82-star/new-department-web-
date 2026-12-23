import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Menu, Search, X } from 'lucide-react';
import SeoHead from '../../components/SEO/SeoHead';
import { BATCHES, getBatchByYear } from './batchData';
import { SITE_INFO } from '../../data/departmentData';

const PAGE_SIZE_OPTIONS = [12, 20, 32];

function getInitials(name) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function StudentModal({ student, batch, onClose }) {
  const [imgErr, setImgErr] = useState(false);
  const initials = getInitials(student.name);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-name"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3000,
        backgroundColor: 'rgba(24, 21, 31, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #D1CBD8',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 6px 18px rgba(24, 21, 31, 0.1)',
          position: 'relative',
          padding: '28px',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close student profile"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            border: '1px solid #D1CBD8',
            backgroundColor: '#F8F7FA',
            color: '#18151F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            style={{
              width: '124px',
              height: '124px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid #D1CBD8',
              boxShadow: '0 2px 8px rgba(24, 21, 31, 0.035)',
              backgroundColor: '#F3E8FF',
              margin: '0 auto 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {student.photo && !imgErr ? (
              <img
                src={student.photo}
                alt={student.name}
                width="124"
                height="124"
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
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#6B21A8' }}>{initials}</span>
            )}
          </div>
          <h2 id="student-modal-name" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '4px' }}>
            {student.name}
          </h2>
          <span className="tag-pill tag-pill-purple" style={{ fontFamily: 'monospace' }}>
            {student.regNo}
          </span>
        </div>

        <dl style={{ margin: '0 0 22px', borderTop: '1px solid #D1CBD8' }}>
          {[
            { label: 'Programme', value: 'B.Sc Computer Science with Cyber Security' },
            { label: 'Academic Cohort', value: `${batch.label} (${batch.academicYear})` },
            { label: 'Institution', value: SITE_INFO.collegeName },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '10px 0',
                borderBottom: '1px solid #D1CBD8',
                fontSize: '0.88rem',
              }}
            >
              <dt style={{ fontWeight: 600, color: '#55515D' }}>{row.label}</dt>
              <dd style={{ margin: 0, fontWeight: 600, color: '#18151F', textAlign: 'right' }}>{row.value}</dd>
            </div>
          ))}
        </dl>

        <button type="button" onClick={onClose} className="btn btn-primary" style={{ width: '100%' }}>
          Close Profile
        </button>
      </motion.div>
    </motion.div>
  );
}

function StudentCard({ student, index, onOpen }) {
  const [imgErr, setImgErr] = useState(false);
  const initials = getInitials(student.name);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.24), ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      onClick={() => onOpen(student)}
      className="academic-card student-card-btn"
      style={{
        padding: '22px 16px',
        textAlign: 'center',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: '100%',
        height: '100%',
      }}
    >
      <div
        className="student-avatar-ring"
        style={{
          width: '112px',
          height: '112px',
          borderRadius: '50%',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(24, 21, 31, 0.035)',
          backgroundColor: '#F3E8FF',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {student.photo && !imgErr ? (
          <img
            src={student.photo}
            alt={student.name}
            width="112"
            height="112"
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
              transition: 'transform 0.3s ease',
            }}
          />
        ) : (
          <span style={{ fontSize: '1.45rem', fontWeight: 700, color: '#6B21A8' }}>{initials}</span>
        )}
      </div>
      <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#18151F', marginBottom: '4px', lineHeight: 1.3 }}>
        {student.name}
      </div>
      <div style={{ fontSize: '0.77rem', color: '#55515D', fontFamily: 'monospace', marginTop: 'auto' }}>
        {student.regNo}
      </div>
    </motion.button>
  );
}

export default function BatchDetailPage() {
  const { year } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const batch = useMemo(() => getBatchByYear(year) || BATCHES[0], [year]);

  useEffect(() => {
    setPage(1);
    setSearch('');
  }, [year]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [year, page]);

  const handleBatchSelect = useCallback((y) => navigate(`/batch/${y}`), [navigate]);

  const filtered = useMemo(() => {
    let list = batch.students || [];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) => s.name.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q));
    }
    return [...list].sort((a, b) =>
      (a.regNo || '').localeCompare(b.regNo || '', undefined, { numeric: true, sensitivity: 'base' })
    );
  }, [batch.students, search]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = useMemo(
    () => filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page, pageSize]
  );

  useEffect(() => {
    setPage(1);
  }, [search, pageSize]);

  return (
    <>
      <SeoHead
        title={`${batch.label} (${batch.academicYear}) | Erode Arts Cyber Security`}
        description={`Student roster and academic directory for ${batch.label} (${batch.academicYear}) in B.Sc Computer Science (Cyber Security) at Erode Arts and Science College (EASC), Erode.`}
        keywords={`Erode Arts ${batch.label}, EASC Cyber Security ${batch.year}, B.Sc Cyber Security Student Directory Erode`}
        path={`/batch/${batch.year}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Batches', to: '/batch' },
          { label: batch.label, to: `/batch/${batch.year}` },
        ]}
      />

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 72px)', backgroundColor: '#FFFFFF' }}>
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(24, 21, 31, 0.4)', zIndex: 99 }}
          />
        )}

        {/* Sidebar */}
        <aside
          aria-label="Batch navigation"
          className={`batch-sidebar-clean${sidebarOpen ? ' mobile-open' : ''}`}
          style={{
            width: '240px',
            flexShrink: 0,
            backgroundColor: '#F8F7FA',
            borderRight: '1px solid #D1CBD8',
            position: 'fixed',
            top: '72px',
            bottom: 0,
            left: 0,
            zIndex: 100,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform 0.25s ease',
          }}
        >
          <div style={{ padding: '20px', borderBottom: '1px solid #D1CBD8' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', color: '#9333EA', marginBottom: '4px' }}>
              Student Portal
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: '#18151F' }}>
              Academic Batches
            </div>
          </div>

          <div style={{ padding: '12px 0', flex: 1 }}>
            {BATCHES.map((b) => {
              const isActive = b.year === batch.year;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    handleBatchSelect(b.year);
                    setSidebarOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '11px 20px',
                    backgroundColor: isActive ? '#F3E8FF' : 'transparent',
                    border: 'none',
                    borderLeft: isActive ? '3px solid #9333EA' : '3px solid transparent',
                    color: isActive ? '#6B21A8' : '#55515D',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span>Batch {b.year}</span>
                  <span className="tag-pill" style={{ fontSize: '0.72rem', padding: '2px 8px' }}>
                    {b.comingSoon ? 'Soon' : b.students.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '16px', borderTop: '1px solid #D1CBD8' }}>
            <Link to="/batch" className="btn btn-secondary" style={{ width: '100%', padding: '9px 12px', fontSize: '0.84rem' }}>
              <ArrowLeft size={14} />
              <span>All Batches</span>
            </Link>
          </div>
        </aside>

        {/* Main Column */}
        <div className="batch-main-clean" style={{ marginLeft: '240px', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{ backgroundColor: '#F8F7FA', borderBottom: '1px solid #D1CBD8', padding: '28px 32px' }}
          >
            <div style={{ fontSize: '0.8rem', color: '#55515D', marginBottom: '8px' }}>
              <Link to="/batch" style={{ color: '#6B21A8', fontWeight: 600 }}>All Batches</Link>
              {' › '}
              <span style={{ color: '#18151F', fontWeight: 600 }}>{batch.label}</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', marginBottom: '6px' }}>
              {batch.label} ({batch.academicYear})
            </h1>
            <p style={{ margin: '0 0 12px', maxWidth: '640px' }}>{batch.description}</p>
            {!batch.comingSoon && (
              <span className="tag-pill tag-pill-purple">{batch.students.length} Students</span>
            )}
          </motion.div>

          {batch.comingSoon ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 24px', textAlign: 'center' }}>
              <div style={{ maxWidth: '420px' }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '10px' }}>Enrollment Upcoming</h2>
                <p style={{ marginBottom: '22px' }}>{batch.description}</p>
                <Link to="/batch" className="btn btn-primary">
                  ← View Active Batches
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, padding: '28px 32px 56px' }} className="batch-body-pad">
              {/* Toolbar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ flex: 1, minWidth: '220px', position: 'relative' }}>
                  <label htmlFor="batch-detail-search" className="sr-only">
                    Search students in {batch.label}
                  </label>
                  <Search size={16} color="#55515D" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    id="batch-detail-search"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search in ${batch.label}...`}
                    style={{
                      width: '100%',
                      padding: '10px 36px 10px 36px',
                      borderRadius: '10px',
                      border: '1px solid #D1CBD8',
                      fontSize: '0.9rem',
                      color: '#18151F',
                    }}
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label="Clear search"
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#55515D' }}
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                <span className="tag-pill">
                  {search ? `${filtered.length} / ${batch.students.length} matching` : `${batch.students.length} students`}
                </span>

                <select
                  aria-label="Students per page"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  style={{
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: '1px solid #D1CBD8',
                    backgroundColor: '#FFFFFF',
                    color: '#18151F',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                  }}
                >
                  {PAGE_SIZE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Show {opt}
                    </option>
                  ))}
                </select>
              </div>

              {paged.length > 0 ? (
                <div className="student-grid-clean">
                  {paged.map((student, i) => (
                    <StudentCard key={student.id} student={student} index={i} onOpen={setSelectedStudent} />
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '56px 20px' }}>
                  <h3 style={{ marginBottom: '8px' }}>No matching students</h3>
                  <p style={{ marginBottom: '18px' }}>No student matched &ldquo;{search}&rdquo;.</p>
                  <button type="button" onClick={() => setSearch('')} className="btn btn-primary">
                    Clear Search
                  </button>
                </div>
              )}

              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '36px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage(Math.max(1, page - 1))}
                    aria-label="Previous page"
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      border: '1px solid #D1CBD8',
                      backgroundColor: '#FFFFFF',
                      cursor: page === 1 ? 'not-allowed' : 'pointer',
                      opacity: page === 1 ? 0.5 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPage(p)}
                      style={{
                        minWidth: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: page === p ? '1px solid #9333EA' : '1px solid #D1CBD8',
                        backgroundColor: page === p ? '#9333EA' : '#FFFFFF',
                        color: page === p ? '#FFFFFF' : '#18151F',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    aria-label="Next page"
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      border: '1px solid #D1CBD8',
                      backgroundColor: '#FFFFFF',
                      cursor: page === totalPages ? 'not-allowed' : 'pointer',
                      opacity: page === totalPages ? 0.5 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Clean Light Footer */}
          <footer
            style={{
              backgroundColor: '#F8F7FA',
              borderTop: '1px solid #D1CBD8',
              padding: '18px 32px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '0.82rem',
              color: '#55515D',
            }}
          >
            <span>© {new Date().getFullYear()} {SITE_INFO.fullTitle}</span>
            <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
              {[
                ['/', 'Home'],
                ['/about', 'About'],
                ['/faculty', 'Faculty'],
                ['/gallery', 'Gallery'],
                ['/contact', 'Contact'],
              ].map(([path, label]) => (
                <Link key={path} to={path} style={{ color: '#6B21A8', fontWeight: 600 }}>
                  {label}
                </Link>
              ))}
            </div>
          </footer>
        </div>

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="batch-mobile-fab"
          aria-label="Open batch sidebar"
          style={{
            display: 'none',
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            zIndex: 200,
            width: '46px',
            height: '46px',
            borderRadius: '10px',
            backgroundColor: '#9333EA',
            color: '#FFFFFF',
            border: 'none',
            cursor: 'pointer',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(107, 33, 168, 0.28)',
          }}
        >
          <Menu size={20} />
        </button>

        <AnimatePresence>
          {selectedStudent && (
            <StudentModal student={selectedStudent} batch={batch} onClose={() => setSelectedStudent(null)} />
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .student-grid-clean {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .student-avatar-ring {
          border: 1px solid #D1CBD8;
          transition: border-color 200ms ease;
        }
        .student-card-btn:hover .student-avatar-ring {
          border-color: #9333EA;
        }
        .student-card-btn:hover .student-avatar-ring img {
          transform: scale(1.04);
        }
        @media (max-width: 1280px) {
          .student-grid-clean { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 1024px) {
          .student-grid-clean { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 960px) {
          .batch-sidebar-clean { transform: translateX(-100%); }
          .batch-sidebar-clean.mobile-open { transform: translateX(0) !important; }
          .batch-main-clean { margin-left: 0 !important; }
          .batch-mobile-fab { display: flex !important; }
        }
        @media (max-width: 640px) {
          .batch-body-pad { padding: 20px 16px 40px !important; }
          .student-grid-clean { grid-template-columns: repeat(2, 1fr); gap: 12px; }
        }
      `}</style>
    </>
  );
}

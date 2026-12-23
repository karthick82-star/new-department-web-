import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function FacultyDetailModal({ faculty, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [faculty, onClose]);

  if (!faculty) return null;

  const initials = faculty.name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const rows = [
    { label: 'Name', value: faculty.name },
    { label: 'Designation', value: faculty.designation || faculty.role },
    { label: 'Department', value: faculty.department || 'Computer Science with Cyber Security' },
    { label: 'Educational Qualification', value: faculty.qualification },
    faculty.dateOfJoining && { label: 'Date of Joining', value: faculty.dateOfJoining },
    faculty.areaOfSpecialization && { label: 'Area of Specialization', value: faculty.areaOfSpecialization },
    faculty.experience && { label: 'Teaching Experience', value: faculty.experience },
    faculty.publications && { label: 'Journal Publications', value: faculty.publications },
    faculty.contact && { label: 'Contact Number', value: faculty.contact },
  ].filter(Boolean);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faculty-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(24, 21, 31, 0.55)',
        zIndex: 2500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="faculty-modal-card"
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '10px',
          maxWidth: '760px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 6px 18px rgba(24, 21, 31, 0.09)',
          border: '1px solid #D1CBD8',
          position: 'relative',
          padding: '28px',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close faculty profile dialog"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            backgroundColor: '#F8F7FA',
            border: '1px solid #D1CBD8',
            color: '#18151F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <span className="tag-pill tag-pill-purple">Faculty Academic Profile</span>
        </div>

        <div className="faculty-modal-grid">
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '176px',
                height: '212px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #D1CBD8',
                backgroundColor: '#F8F7FA',
                margin: '0 auto 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {!imgError && faculty.photo ? (
                <img
                  src={faculty.photo}
                  alt={`${faculty.name} — ${faculty.designation}`}
                  width="176"
                  height="212"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <span style={{ fontSize: '2rem', fontWeight: 700, color: '#9333EA' }}>{initials}</span>
              )}
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#6B21A8' }}>
              {faculty.role || faculty.designation}
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <h2
              id="faculty-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                color: '#18151F',
                marginBottom: '8px',
              }}
            >
              {faculty.name}
            </h2>

            {faculty.bio && (
              <p style={{ fontSize: '0.92rem', color: '#55515D', marginBottom: '18px' }}>{faculty.bio}</p>
            )}

            <dl style={{ margin: 0, borderTop: '1px solid #D1CBD8' }}>
              {rows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '175px 1fr',
                    gap: '12px',
                    padding: '9px 0',
                    borderBottom: '1px solid #D1CBD8',
                    fontSize: '0.88rem',
                  }}
                  className="faculty-dl-row"
                >
                  <dt style={{ fontWeight: 600, color: '#18151F' }}>{row.label}</dt>
                  <dd style={{ margin: 0, color: '#55515D', wordBreak: 'break-word' }}>{row.value}</dd>
                </div>
              ))}

              {faculty.email && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '175px 1fr',
                    gap: '12px',
                    padding: '9px 0',
                    borderBottom: '1px solid #D1CBD8',
                    fontSize: '0.88rem',
                  }}
                  className="faculty-dl-row"
                >
                  <dt style={{ fontWeight: 600, color: '#18151F' }}>Email</dt>
                  <dd style={{ margin: 0, wordBreak: 'break-all' }}>
                    {faculty.email.split('/').map((emailStr, idx) => {
                      const cleanEmail = emailStr.trim();
                      return (
                        <span key={cleanEmail}>
                          {idx > 0 && ' / '}
                          <a
                            href={`mailto:${cleanEmail}`}
                            style={{ color: '#9333EA', fontWeight: 600, textDecoration: 'underline' }}
                          >
                            {cleanEmail}
                          </a>
                        </span>
                      );
                    })}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </motion.div>

      <style>{`
        .faculty-modal-grid {
          display: grid;
          grid-template-columns: 190px 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 640px) {
          .faculty-modal-card { padding: 20px 16px !important; }
          .faculty-modal-grid { grid-template-columns: 1fr; gap: 18px; }
          .faculty-dl-row { grid-template-columns: 1fr !important; gap: 4px !important; }
        }
      `}</style>
    </motion.div>
  );
}

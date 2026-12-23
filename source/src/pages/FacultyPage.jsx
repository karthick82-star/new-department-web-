import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageHero from '../components/UI/PageHero';
import FacultyDetailModal from '../components/UI/FacultyDetailModal';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { FACULTY_MEMBERS, SITE_INFO } from '../data/departmentData';

function FacultyCard({ faculty, onSelect }) {
  const [imgError, setImgError] = useState(false);
  const initials = faculty.name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <motion.article
      data-gsap-item
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="academic-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '28px 22px',
        height: '100%',
      }}
    >
      <div
        style={{
          width: '116px',
          height: '116px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1px solid #D1CBD8',
          backgroundColor: '#F8F7FA',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {!imgError && faculty.photo ? (
          <img
            src={faculty.photo}
            alt={`${faculty.name} — ${faculty.designation}`}
            width="116"
            height="116"
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 18%',
              filter: 'contrast(1.04) saturate(1.05)',
              imageRendering: '-webkit-optimize-contrast',
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#9333EA' }}>{initials}</span>
        )}
      </div>

      <span className="tag-pill tag-pill-purple" style={{ marginBottom: '10px', fontSize: '0.72rem' }}>
        {faculty.designation}
      </span>

      <h3 style={{ fontSize: '1.14rem', marginBottom: '4px' }}>{faculty.name}</h3>

      <div style={{ fontSize: '0.84rem', color: '#55515D', fontStyle: 'italic', marginBottom: '10px' }}>
        {faculty.qualification}
      </div>

      {faculty.bio && (
        <p style={{ fontSize: '0.86rem', color: '#55515D', marginBottom: '18px', flex: 1 }}>
          {faculty.bio}
        </p>
      )}

      <button
        type="button"
        onClick={() => onSelect(faculty)}
        className="btn btn-primary"
        style={{ width: '100%', padding: '9px 16px', fontSize: '0.85rem' }}
      >
        View Profile
      </button>
    </motion.article>
  );
}

export default function FacultyPage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const hod = FACULTY_MEMBERS.find((f) => f.isHod);
  const teachingFaculty = FACULTY_MEMBERS.filter((f) => !f.isHod && !f.isLabStaff);
  const labFaculty = FACULTY_MEMBERS.filter((f) => f.isLabStaff);

  const facultySchemas = FACULTY_MEMBERS.map((member) => ({
    '@type': 'Person',
    name: member.name,
    jobTitle: member.designation,
    description: member.bio,
    image: `${SITE_INFO.siteUrl}${member.photo}`,
    email: member.email.split('/')[0].trim(),
    knowsAbout: member.specializations,
    worksFor: {
      '@id': `${SITE_INFO.siteUrl}/#department`,
    },
    affiliation: {
      '@id': `${SITE_INFO.siteUrl}/#college`,
    },
  }));

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Faculty Directory | Erode Arts Cyber Security Department"
        description="Meet the Head of Department, Assistant Professors, and Lab Faculty of the Cyber Security Department at Erode Arts and Science College (EASC), Erode."
        keywords="Erode Arts Cyber Security Faculty, EASC Cyber Security Head of Department, Erode Arts Computer Science Professors"
        path="/faculty"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Faculty Directory', to: '/faculty' },
        ]}
        jsonLd={facultySchemas}
      />

      <PageHero
        badge="Academic Team"
        title="Faculty Directory"
        subtitle="Dedicated educators and laboratory specialists guiding cybersecurity instruction, research, and student mentorship at EASC."
      />

      <section className="section-pad">
        <div className="container">
          {/* HOD Spotlight */}
          {hod && (
            <div
              className="hod-page-card dept-panel"
              style={{
                backgroundColor: '#F8F7FA',
                padding: '28px',
                marginBottom: '36px',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div
                  data-gsap="image"
                  style={{
                    width: '164px',
                    height: '196px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid #D1CBD8',
                    backgroundColor: '#FFFFFF',
                    margin: '0 auto 12px',
                  }}
                >
                  <img
                    src={hod.photo}
                    alt={`${hod.name} — ${hod.role}`}
                    width="164"
                    height="196"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
                <span className="tag-pill tag-pill-purple">Head of Department</span>
              </div>

              <div data-gsap="text">
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '6px' }}>
                  {hod.name}
                </h2>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#6B21A8', marginBottom: '12px' }}>
                  {hod.designation} · {hod.qualification}
                </div>
                <p style={{ maxWidth: '660px', marginBottom: '18px' }}>{hod.bio}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                  <span className="tag-pill">Specialization: {hod.areaOfSpecialization}</span>
                  <span className="tag-pill">Experience: {hod.experience}</span>
                  <span className="tag-pill">{hod.publications}</span>
                </div>

                <button type="button" onClick={() => setSelectedFaculty(hod)} className="btn btn-primary">
                  View Full Academic Details
                </button>
              </div>
            </div>
          )}

          {/* Teaching Faculty */}
          <div className="section-header">
            <div data-gsap="text" className="section-label">Teaching Staff</div>
            <h2 data-gsap="heading">Assistant Professors</h2>
          </div>

          <div data-gsap="stagger" className="faculty-page-grid" style={{ marginBottom: '40px' }}>
            {teachingFaculty.map((member) => (
              <FacultyCard key={member._id} faculty={member} onSelect={setSelectedFaculty} />
            ))}
          </div>

          {/* Lab Faculty */}
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Technical Support</div>
            <h2 data-gsap="heading">Laboratory Faculty</h2>
          </div>

          <div data-gsap="stagger" className="lab-faculty-wrap">
            {labFaculty.map((member) => (
              <div key={member._id} style={{ maxWidth: '380px', width: '100%' }}>
                <FacultyCard faculty={member} onSelect={setSelectedFaculty} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedFaculty && (
          <FacultyDetailModal faculty={selectedFaculty} onClose={() => setSelectedFaculty(null)} />
        )}
      </AnimatePresence>

      <style>{`
        .hod-page-card {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 32px;
          align-items: center;
        }
        .faculty-page-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          align-items: stretch;
        }
        .lab-faculty-wrap {
          display: flex;
          justify-content: center;
        }
        @media (max-width: 960px) {
          .faculty-page-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 720px) {
          .hod-page-card { grid-template-columns: 1fr; text-align: center; }
        }
        @media (max-width: 600px) {
          .faculty-page-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

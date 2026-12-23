import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { DEPARTMENT_OBJECTIVES, PROGRAMMES, SITE_INFO } from '../data/departmentData';

export default function ObjectivePage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);
  const programme = PROGRAMMES[0];

  const courseSchema = {
    '@type': 'Course',
    name: programme.name,
    courseCode: programme.code,
    description: programme.description,
    provider: {
      '@id': `${SITE_INFO.siteUrl}/#department`,
    },
    educationalLevel: 'Undergraduate',
    timeRequired: 'P3Y',
    teaches: programme.curriculumAreas,
    occupationalCategory: programme.careerPaths,
    inLanguage: 'en-IN',
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="B.Sc Cyber Security Course & Objectives | Erode Arts Cyber Security"
        description="Explore academic objectives, B.Sc Computer Science (Cyber Security) eligibility, 3-year duration, and 19 core cybersecurity subjects at Erode Arts and Science College (EASC), Erode."
        keywords="Erode Arts Cyber Security Course, B.Sc Cyber Security Erode Arts, Cyber Security Department Objectives, EASC Cyber Security Curriculum"
        path="/objective"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Objectives & Programme', to: '/objective' },
        ]}
        jsonLd={courseSchema}
      />

      <PageHero
        badge="Academic Framework"
        title="Objectives & Programmes"
        subtitle="Core educational objectives, B.Sc Computer Science (Cyber Security) programme structure, and curriculum domains."
      />

      {/* Department Objectives */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Department Objectives</div>
            <h2 data-gsap="heading">Nine Guiding Academic Goals</h2>
            <p data-gsap="text">
              Our core objectives shape curriculum delivery, practical laboratory sessions, and
              ethical standards across the undergraduate degree.
            </p>
          </div>

          <div data-gsap="stagger" className="objectives-clean-grid">
            {DEPARTMENT_OBJECTIVES.map((obj) => (
              <motion.article
                key={obj.num}
                data-gsap-item
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="dept-card"
                style={{
                  padding: '24px',
                  height: '100%',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#9333EA', marginBottom: '8px' }}>
                  {obj.num}
                </div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '8px' }}>{obj.title}</h3>
                <p style={{ fontSize: '0.9rem', margin: 0 }}>{obj.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Programme Offered */}
      <section className="section-pad-alt">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Programme Offered</div>
            <h2 data-gsap="heading">{programme.name}</h2>
            <p data-gsap="text">Structured three-year undergraduate degree combining computer science and cyber defense.</p>
          </div>

          <motion.div
            data-gsap="text"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="dept-card"
            style={{
              padding: '32px',
            }}
          >
            <div className="prog-specs-row">
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6B21A8', marginBottom: '4px' }}>
                  Duration
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#18151F' }}>{programme.duration}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6B21A8', marginBottom: '4px' }}>
                  Eligibility
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#18151F' }}>{programme.eligibility}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6B21A8', marginBottom: '4px' }}>
                  Certifications Guided
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#18151F' }}>
                  {programme.certificationsGuided.join(' · ')}
                </div>
              </div>
            </div>

            <p style={{ marginTop: '20px', marginBottom: '20px' }}>{programme.description}</p>

            <Link to="/contact" className="btn btn-primary">
              <span>Enquire About Admissions</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Core Curriculum Areas */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Curriculum Domains</div>
            <h2 data-gsap="heading">Core Cybersecurity &amp; Computing Areas</h2>
            <p data-gsap="text">Technical domains covered across lectures, practical labs, workshops, and projects.</p>
          </div>

          <div
            data-gsap="stagger"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              justifyContent: 'center',
              maxWidth: '880px',
              margin: '0 auto',
            }}
          >
            {programme.curriculumAreas.map((tag) => (
              <span key={tag} data-gsap-item className="tag-pill" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .objectives-clean-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .prog-specs-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid #D1CBD8;
        }
        @media (max-width: 960px) {
          .objectives-clean-grid { grid-template-columns: repeat(2, 1fr); }
          .prog-specs-row { grid-template-columns: 1fr; gap: 14px; }
        }
        @media (max-width: 580px) {
          .objectives-clean-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

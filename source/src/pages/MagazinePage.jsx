import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileCheck, FileText, UserCheck } from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import magazineCoverImg from '../assets/magazine-cover.png';
import { PUBLICATIONS, SITE_INFO } from '../data/departmentData';

export default function MagazinePage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);
  const [coverSrc, setCoverSrc] = useState(PUBLICATIONS.featured.coverImage);

  const articleSchema = {
    '@type': 'Article',
    headline: PUBLICATIONS.featured.title,
    description: PUBLICATIONS.featured.description,
    image: `${SITE_INFO.siteUrl}${PUBLICATIONS.featured.coverImage}`,
    datePublished: '2026-07-01',
    author: {
      '@type': 'EducationalOrganization',
      name: SITE_INFO.fullTitle,
    },
    publisher: {
      '@id': `${SITE_INFO.siteUrl}/#department`,
    },
    mainEntityOfPage: `${SITE_INFO.siteUrl}/magazine`,
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Cyber Security Magazine July 2026 | Erode Arts Cyber Security"
        description="Read the official Cyber Security Magazine – July 2026 published by the Department of Computer Science with Cyber Security at Erode Arts and Science College (EASC), Erode."
        keywords="Erode Arts Cyber Security Magazine, EASC Cyber Security Publication, Student Cybersecurity Articles Erode"
        path="/magazine"
        image={PUBLICATIONS.featured.coverImage}
        imageAlt="Erode Arts Cyber Security Magazine July 2026 Cover"
        type="article"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Magazine', to: '/magazine' },
        ]}
        jsonLd={articleSchema}
      />

      <PageHero
        badge="Official Publication"
        title="Department Magazine"
        subtitle="Official digital publication of the Department of Computer Science with Cyber Security."
      />

      {/* Featured July 2026 Magazine */}
      <section className="section-pad">
        <div className="container">
          <article
            style={{
              padding: '28px',
            }}
            className="magazine-featured-grid dept-panel"
          >
            <div>
              <span data-gsap="text" className="tag-pill tag-pill-purple" style={{ marginBottom: '14px' }}>
                Official Publication · {PUBLICATIONS.featured.edition}
              </span>
              <h2 data-gsap="heading" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', marginBottom: '8px' }}>
                {PUBLICATIONS.featured.title}
              </h2>
              <p data-gsap="text" style={{ fontSize: '0.95rem', fontWeight: 600, color: '#6B21A8', marginBottom: '14px' }}>
                {PUBLICATIONS.featured.subtitle}
              </p>
              <p data-gsap="text" style={{ marginBottom: '22px' }}>{PUBLICATIONS.featured.description}</p>

              <div
                data-gsap="text"
                className="dept-panel"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '14px 24px',
                  padding: '14px 18px',
                  backgroundColor: '#F8F7FA',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: '#18151F',
                  marginBottom: '24px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Calendar size={16} color="#9333EA" /> {PUBLICATIONS.featured.date}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <FileText size={16} color="#9333EA" /> {PUBLICATIONS.featured.pages} ({PUBLICATIONS.featured.fileSize})
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <UserCheck size={16} color="#9333EA" /> {PUBLICATIONS.featured.editor}
                </span>
              </div>

              <div data-gsap="text">
                <a
                  href={PUBLICATIONS.featured.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FileCheck size={18} />
                  <span>Open PDF Magazine</span>
                </a>
              </div>
            </div>

            <div data-gsap="parallax" style={{ display: 'flex', justifyContent: 'center' }}>
              <motion.a
                data-gsap="image"
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                href={PUBLICATIONS.featured.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dept-card"
                style={{
                  display: 'block',
                  maxWidth: '290px',
                  width: '100%',
                  overflow: 'hidden',
                }}
                aria-label="Open Cyber Security Magazine July 2026 PDF"
              >
                <img
                  src={coverSrc}
                  alt="EASC Cyber Security Magazine July 2026 Cover"
                  width="290"
                  height="400"
                  onError={() => {
                    if (coverSrc !== magazineCoverImg) {
                      setCoverSrc(magazineCoverImg);
                    }
                  }}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </motion.a>
            </div>
          </article>
        </div>
      </section>

      <style>{`
        .magazine-featured-grid {
          display: grid;
          grid-template-columns: 1fr 290px;
          gap: 32px;
          align-items: center;
        }
        @media (max-width: 860px) {
          .magazine-featured-grid { grid-template-columns: 1fr; padding: 24px 18px !important; }
        }
      `}</style>
    </div>
  );
}

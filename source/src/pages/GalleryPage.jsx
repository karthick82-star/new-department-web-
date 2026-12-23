import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/departmentData';

function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2500,
        backgroundColor: 'rgba(24, 21, 31, 0.85)',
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
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '10px',
          maxWidth: '900px',
          width: '100%',
          overflow: 'hidden',
          border: '1px solid #D1CBD8',
          boxShadow: '0 6px 18px rgba(24, 21, 31, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderBottom: '1px solid #D1CBD8',
            backgroundColor: '#F8F7FA',
          }}
        >
          <div>
            <span className="tag-pill tag-pill-purple" style={{ marginRight: '10px', fontSize: '0.72rem' }}>
              {item.category}
            </span>
            <strong style={{ color: '#18151F', fontSize: '0.96rem' }}>{item.title}</strong>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              border: '1px solid #D1CBD8',
              backgroundColor: '#FFFFFF',
              color: '#18151F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            position: 'relative',
            backgroundColor: '#18151F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photo"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1CBD8',
              color: '#18151F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <img
            src={item.image}
            alt={item.title}
            style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '6px' }}
          />

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photo"
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1CBD8',
              color: '#18151F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);

  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category.trim() === activeFilter.trim());

  const grouped = GALLERY_CATEGORIES.slice(1).reduce((acc, cat) => {
    const catItems = filtered.filter((item) => item.category.trim() === cat.trim());
    if (catItems.length > 0) acc[cat] = catItems;
    return acc;
  }, {});

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const navLightbox = useCallback(
    (dir) => {
      if (!lightbox || filtered.length === 0) return;
      const idx = filtered.findIndex((i) => i._id === lightbox._id);
      const next = (idx + dir + filtered.length) % filtered.length;
      setLightbox(filtered[next]);
    },
    [lightbox, filtered]
  );

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Events & Activities Gallery | Erode Arts Cyber Security Department"
        description="Photo gallery of Ethical Hacking workshops, Cyber Crime Awareness drives, DigiLocker training, technical exhibitions, Freshers Day, and Pongal & Onam celebrations at Erode Arts Cyber Security Department."
        keywords="Erode Arts Cyber Security Gallery, EASC Cyber Crime Awareness, Erode Arts Ethical Hacking Workshop Photos"
        path="/gallery"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Gallery', to: '/gallery' },
        ]}
        jsonLd={{
          '@type': 'ImageGallery',
          name: 'Erode Arts Cyber Security Department Photo Gallery',
          description: 'Activities, technical workshops, awareness programmes, and cultural events of the Department of Computer Science with Cyber Security at Erode Arts and Science College.',
          numberOfItems: GALLERY_ITEMS.length,
        }}
      />

      <PageHero
        badge="Campus Archive"
        title="Department Photo Gallery"
        subtitle="Authentic documentation of ethical hacking workshops, awareness programmes, exhibitions, and student celebrations."
      />

      <section className="section-pad">
        <div className="container">
          {/* Category Filter Bar */}
          <div
            data-gsap="text"
            role="tablist"
            aria-label="Filter gallery by event category"
            className="gallery-filter-bar dept-panel"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              padding: '14px',
              backgroundColor: '#F8F7FA',
              marginBottom: '28px',
            }}
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: isActive ? '1px solid #9333EA' : '1px solid #D1CBD8',
                    backgroundColor: isActive ? '#9333EA' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#55515D',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} style={{ marginBottom: '34px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '12px',
                  marginBottom: '20px',
                  borderBottom: '1px solid #D1CBD8',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#18151F' }}>
                  {category}
                </h2>
                <span className="tag-pill tag-pill-purple">
                  {items.length} {items.length === 1 ? 'Photo' : 'Photos'}
                </span>
              </div>

              <div className="gallery-grid-clean">
                {items.map((item, idx) => (
                  <motion.button
                    key={item._id}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.25), ease: 'easeOut' }}
                    whileHover={{ y: -4 }}
                    onClick={() => setLightbox(item)}
                    aria-label={`View ${item.title}`}
                    style={{
                      padding: 0,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                    }}
                    className="dept-card gallery-item-btn"
                  >
                    <div style={{ width: '100%', aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#F8F7FA' }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        width="360"
                        height="225"
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                      />
                    </div>
                    <div style={{ padding: '12px 14px', fontSize: '0.86rem', fontWeight: 600, color: '#18151F' }}>
                      {item.title}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            item={lightbox}
            onClose={closeLightbox}
            onPrev={() => navLightbox(-1)}
            onNext={() => navLightbox(1)}
          />
        )}
      </AnimatePresence>

      <style>{`
        .gallery-grid-clean {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          align-items: stretch;
        }
        .gallery-item-btn:hover img {
          transform: scale(1.04);
        }
        @media (max-width: 1024px) {
          .gallery-grid-clean { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .gallery-grid-clean { grid-template-columns: repeat(2, 1fr); }
          .gallery-filter-bar { flex-wrap: nowrap !important; overflow-x: auto; }
        }
        @media (max-width: 480px) {
          .gallery-grid-clean { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

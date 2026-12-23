import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCode,
  Headphones,
  Laptop,
  Maximize2,
  Presentation,
  ShieldCheck,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { HARDWARE_CONFIG, LAB_FACILITIES, LAB_SPACES, SOFTWARE_CONFIG } from '../data/departmentData';

const FACILITY_ICONS = {
  'smart-class': Presentation,
  workstations: Laptop,
  internet: Wifi,
  power: Zap,
  firewall: ShieldCheck,
  support: Headphones,
};

export default function LabPage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev > 0 ? prev - 1 : LAB_SPACES.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev < LAB_SPACES.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Cyber Security Laboratories | Erode Arts Cyber Security Department"
        description="Explore Erode Arts Cyber Security Department laboratories: 40 Intel Core i5 systems, Sophos hardware firewall, Gigabit switches, Wireshark, Nmap, Autopsy, and Cisco Packet Tracer."
        keywords="Erode Arts Cyber Security Lab, EASC Computer Lab, Cyber Security Laboratories Erode, Sophos Firewall Lab EASC"
        path="/lab"
        image="/images/labs/cyber-security-lab.jpg"
        imageAlt="Cyber Security Operations Laboratory at Erode Arts and Science College"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Lab Infrastructure', to: '/lab' },
        ]}
      />

      <PageHero
        badge="Practical Facilities"
        title="Laboratory Infrastructure"
        subtitle="Dedicated computing, networking, and cybersecurity operations laboratories supporting hands-on undergraduate training."
      />

      {/* Lab Showcase */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Specialized Labs</div>
            <h2 data-gsap="heading">Computing, Networking &amp; Cyber Defense Spaces</h2>
            <p data-gsap="text">
              Four dedicated laboratory environments supporting programming, network simulation,
              vulnerability assessment, and digital forensics.
            </p>
          </div>

          <div data-gsap="stagger" className="lab-spaces-grid">
            {LAB_SPACES.map((lab, idx) => (
              <motion.article
                key={lab.id}
                data-gsap-item
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="dept-card"
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${lab.title} photograph`}
                  style={{
                    position: 'relative',
                    padding: 0,
                    border: 'none',
                    cursor: 'pointer',
                    aspectRatio: '16 / 10',
                    backgroundColor: '#F8F7FA',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={lab.image}
                    alt={`${lab.title} at Erode Arts and Science College`}
                    width="560"
                    height="350"
                    loading="lazy"
                    className="lab-hover-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      right: '12px',
                      bottom: '12px',
                      backgroundColor: 'rgba(24, 21, 31, 0.78)',
                      color: '#FFFFFF',
                      padding: '6px 10px',
                      borderRadius: '8px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <Maximize2 size={13} />
                    <span>Enlarge</span>
                  </span>
                </button>

                <div style={{ padding: '18px 20px', flex: 1 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#9333EA', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>
                    {lab.category}
                  </div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '8px' }}>{lab.title}</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>{lab.description}</p>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6B21A8' }}>{lab.tagline}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Facilities Strip */}
      <section className="section-pad-alt">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Support &amp; Readiness</div>
            <h2 data-gsap="heading">Key Laboratory Facilities</h2>
          </div>

          <div data-gsap="stagger" className="facilities-clean-grid">
            {LAB_FACILITIES.map((fac) => {
              const Icon = FACILITY_ICONS[fac.key] || ShieldCheck;
              return (
                <motion.div key={fac.key} data-gsap-item whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="academic-card" style={{ padding: '22px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: '#F3E8FF',
                      color: '#9333EA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{fac.title}</h3>
                  <p style={{ fontSize: '0.88rem', margin: 0 }}>{fac.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hardware & Software Specifications */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Technical Inventory</div>
            <h2 data-gsap="heading">Hardware &amp; Software Specifications</h2>
            <p data-gsap="text">Verified hardware workstations, networking equipment, and installed security/development software.</p>
          </div>

          <div data-gsap="stagger" className="specs-two-col">
            {/* Hardware Table */}
            <div
              data-gsap-item
              className="dept-panel"
              style={{
                padding: '24px',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#F3E8FF', color: '#9333EA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Cpu size={18} />
                </div>
                <h3 style={{ fontSize: '1.12rem' }}>Hardware Configuration</h3>
              </div>

              <div style={{ overflowX: 'auto', border: '1px solid #D1CBD8', borderRadius: '10px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#F8F7FA', borderBottom: '1px solid #D1CBD8' }}>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>#</th>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>Component</th>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>Specification</th>
                      <th style={{ padding: '10px 12px', color: '#18151F', textAlign: 'right' }}>Qty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HARDWARE_CONFIG.map((row, idx) => (
                      <tr
                        key={row.id}
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAF9FC',
                          borderBottom: idx === HARDWARE_CONFIG.length - 1 ? 'none' : '1px solid #D1CBD8',
                        }}
                      >
                        <td style={{ padding: '9px 12px', color: '#55515D' }}>{row.id}</td>
                        <td style={{ padding: '9px 12px', fontWeight: 600, color: '#18151F' }}>{row.item}</td>
                        <td style={{ padding: '9px 12px', color: '#55515D' }}>{row.config}</td>
                        <td style={{ padding: '9px 12px', fontWeight: 600, color: '#6B21A8', textAlign: 'right', whiteSpace: 'nowrap' }}>
                          {row.qty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Software Table */}
            <div
              data-gsap-item
              className="dept-panel"
              style={{
                padding: '24px',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#F3E8FF', color: '#9333EA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileCode size={18} />
                </div>
                <h3 style={{ fontSize: '1.12rem' }}>Software &amp; Security Stack</h3>
              </div>

              <div style={{ overflowX: 'auto', border: '1px solid #D1CBD8', borderRadius: '10px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#F8F7FA', borderBottom: '1px solid #D1CBD8' }}>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>#</th>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>Software</th>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>Version</th>
                      <th style={{ padding: '10px 12px', color: '#18151F' }}>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOFTWARE_CONFIG.map((row, idx) => (
                      <tr
                        key={row.id}
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAF9FC',
                          borderBottom: idx === SOFTWARE_CONFIG.length - 1 ? 'none' : '1px solid #D1CBD8',
                        }}
                      >
                        <td style={{ padding: '9px 12px', color: '#55515D' }}>{row.id}</td>
                        <td style={{ padding: '9px 12px', fontWeight: 600, color: '#18151F' }}>{row.software}</td>
                        <td style={{ padding: '9px 12px', color: '#55515D' }}>{row.version}</td>
                        <td style={{ padding: '9px 12px', fontWeight: 600, color: '#6B21A8' }}>{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lab Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={LAB_SPACES[lightboxIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxIndex(null)}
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
                maxWidth: '920px',
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #D1CBD8',
                boxShadow: '0 6px 18px rgba(24, 21, 31, 0.12)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', backgroundColor: '#F8F7FA', borderBottom: '1px solid #D1CBD8' }}>
                <div>
                  <strong style={{ color: '#18151F' }}>{LAB_SPACES[lightboxIndex].title}</strong>
                  <span style={{ marginLeft: '10px', fontSize: '0.82rem', color: '#55515D' }}>
                    ({lightboxIndex + 1} / {LAB_SPACES.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close laboratory preview"
                  style={{ width: '34px', height: '34px', borderRadius: '10px', border: '1px solid #D1CBD8', backgroundColor: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ position: 'relative', backgroundColor: '#18151F', padding: '16px', display: 'flex', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(lightboxIndex > 0 ? lightboxIndex - 1 : LAB_SPACES.length - 1)}
                  aria-label="Previous lab photo"
                  style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '1px solid #D1CBD8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <ChevronLeft size={20} />
                </button>
                <img
                  src={LAB_SPACES[lightboxIndex].image}
                  alt={LAB_SPACES[lightboxIndex].title}
                  style={{ maxWidth: '100%', maxHeight: '65vh', objectFit: 'contain' }}
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(lightboxIndex < LAB_SPACES.length - 1 ? lightboxIndex + 1 : 0)}
                  aria-label="Next lab photo"
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '1px solid #D1CBD8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <div style={{ padding: '14px 18px', fontSize: '0.9rem', color: '#55515D' }}>
                {LAB_SPACES[lightboxIndex].description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        article:hover .lab-hover-img {
          transform: scale(1.04);
        }
        .lab-spaces-grid,
        .specs-two-col {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .facilities-clean-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        @media (max-width: 960px) {
          .facilities-clean-grid { grid-template-columns: repeat(2, 1fr); }
          .specs-two-col { grid-template-columns: 1fr; }
        }
        @media (max-width: 680px) {
          .lab-spaces-grid,
          .facilities-clean-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

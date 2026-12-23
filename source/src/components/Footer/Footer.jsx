import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '../../data/departmentData';

const academicLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Department' },
  { to: '/objective', label: 'Objectives & Programme' },
  { to: '/faculty', label: 'Faculty Directory' },
  { to: '/lab', label: 'Lab Infrastructure' },
];

const resourceLinks = [
  { to: '/batch', label: 'Batch Directory (2022–2026)' },
  { to: '/magazine', label: 'Department Magazine' },
  { to: '/gallery', label: 'Events Gallery' },
  { to: '/contributors', label: 'Web Contributors' },
  { to: '/contact', label: 'Contact & Admissions' },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: '#F8F7FA',
        borderTop: '1px solid #D1CBD8',
        color: '#55515D',
      }}
    >
      {/* Subtle Brand Accent Rule */}
      <div style={{ height: '3px', backgroundColor: '#9333EA' }} />

      <div className="container" style={{ paddingTop: '40px', paddingBottom: '28px' }}>
        <div className="footer-grid">
          {/* Column 1: Institutional Identity */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1px solid #D1CBD8',
                  backgroundColor: '#FFFFFF',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images/logo.png"
                  alt="EASC Cyber Security Department Logo"
                  width="48"
                  height="48"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  loading="lazy"
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: '1.08rem',
                    color: '#18151F',
                    lineHeight: 1.2,
                  }}
                >
                  {SITE_INFO.collegeName}
                </div>
                <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#6B21A8', marginTop: '2px' }}>
                  {SITE_INFO.departmentName}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#55515D', lineHeight: 1.68, maxWidth: '340px', marginBottom: '18px' }}>
              Providing quality undergraduate education and practical laboratory training in ethical
              hacking, network defense, digital forensics, and cybersecurity in Erode, Tamil Nadu.
            </p>

            {/* Social Icon Links */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EASC Cyber Security YouTube Channel"
                title="YouTube"
                className="footer-social-icon footer-social-yt"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EASC Cyber Security Instagram Page"
                title="Instagram"
                className="footer-social-icon footer-social-ig"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Department Links */}
          <div>
            <h3 className="footer-heading">Department</h3>
            <ul className="footer-nav-list">
              {academicLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources & Portals */}
          <div>
            <h3 className="footer-heading">Students &amp; Resources</h3>
            <ul className="footer-nav-list">
              {resourceLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact & Location */}
          <div>
            <h3 className="footer-heading">Contact &amp; Location</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
                <MapPin size={16} color="#9333EA" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>
                  {SITE_INFO.departmentName}
                  <br />
                  {SITE_INFO.collegeName}
                  <br />
                  Erode, Tamil Nadu – 638009
                </span>
              </div>
              <a href={SITE_INFO.phoneHref} className="footer-contact-link">
                <Phone size={15} color="#9333EA" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <a href={`mailto:${SITE_INFO.email}`} className="footer-contact-link">
                <Mail size={15} color="#9333EA" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.82rem', fontWeight: 600, color: '#9333EA' }}
              >
                View Campus on Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright & Credits Bar */}
        <div
          style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: '1px solid #D1CBD8',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontSize: '0.82rem',
            color: '#55515D',
          }}
        >
          <div style={{ color: '#18151F', fontWeight: 600 }}>
            © {new Date().getFullYear()} {SITE_INFO.fullTitle}. All Rights Reserved.
          </div>

          <div>
            <span>Web Developers (2024–2027 Batch): </span>
            <a
              href="https://www.linkedin.com/in/karthick-v-59b34b314"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              Karthick V
            </a>{' '}
            <span className="credit-role">(Frontend Developer)</span> ·{' '}
            <a
              href="https://www.linkedin.com/in/harish1411-hm"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              Harish D
            </a>{' '}
            <span className="credit-role">(Backend Developer)</span> ·{' '}
            <a
              href="https://www.linkedin.com/in/vibin-arputharaj-1a7b29324/"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              Vibin A
            </a>{' '}
            <span className="credit-role">(SEO)</span>
          </div>

          <div>
            <span>Web Developers (2023–2026 Batch): </span>
            <a
              href="https://www.linkedin.com/in/iyappan-s0511"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              S. Iyappan
            </a>
            ,{' '}
            <a
              href="https://www.linkedin.com/in/hari-prasanth-660b2a366"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              P. Hariprasanth
            </a>
            ,{' '}
            <a
              href="https://www.linkedin.com/in/anu-sri-671b2a366/"
              target="_blank"
              rel="noopener noreferrer"
              className="credit-link"
            >
              S. Anusri
            </a>{' '}
            · <strong style={{ color: '#18151F' }}>V. Shakthi</strong>{' '}
            <span className="credit-role">(Department Logo Creator)</span>
          </div>

          <div>
            Under the Guidance of <strong style={{ color: '#18151F' }}>Dr. J. Daniel Mano</strong>{' '}
            <span className="credit-role">(Head and Assistant Professor)</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 1fr 1.15fr;
          gap: 36px;
        }
        .footer-heading {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #18151F;
          margin-bottom: 16px;
        }
        .footer-nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 0.88rem;
        }
        .footer-nav-list a:hover,
        .footer-contact-link:hover {
          color: #9333EA;
        }
        .footer-contact-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #18151F;
          font-weight: 500;
        }
        .footer-social-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid #D1CBD8;
          background-color: #FFFFFF;
          color: #18151F;
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }
        .footer-social-yt {
          color: #FF0000;
        }
        .footer-social-yt:hover {
          background-color: #FF0000;
          border-color: #FF0000;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(255, 0, 0, 0.22);
        }
        .footer-social-ig {
          color: #E4405F;
        }
        .footer-social-ig:hover {
          background-color: #E4405F;
          border-color: #E4405F;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(228, 64, 95, 0.24);
        }
        .credit-link {
          color: #6B21A8;
          font-weight: 600;
        }
        .credit-link:hover {
          text-decoration: underline;
        }
        .credit-role {
          color: #9333EA;
          font-weight: 500;
        }
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </footer>
  );
}

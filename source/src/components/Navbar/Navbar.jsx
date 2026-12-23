import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE_INFO } from '../../data/departmentData';

const NAV_ITEMS = [
  { type: 'link', to: '/', label: 'Home' },
  {
    type: 'dropdown',
    label: 'Department',
    prefixes: ['/about', '/objective', '/faculty', '/lab', '/lab-infrastructure'],
    items: [
      { to: '/about', label: 'About Department', desc: 'Story, vision, mission & milestones' },
      { to: '/objective', label: 'Objectives & Programme', desc: 'B.Sc Cyber Security & curriculum' },
      { to: '/faculty', label: 'Faculty Directory', desc: 'Head of Department & teaching staff' },
      { to: '/lab', label: 'Lab Infrastructure', desc: 'Labs, hardware & software stack' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Academics & Students',
    prefixes: ['/batch', '/magazine', '/contributors'],
    items: [
      { to: '/batch', label: 'Batch Directory', desc: 'Student cohorts (2022–2026)' },
      { to: '/magazine', label: 'Department Magazine', desc: 'Official Cyber Security Magazine' },
      { to: '/contributors', label: 'Web Contributors', desc: 'Student developers & contributors' },
    ],
  },
  { type: 'link', to: '/gallery', label: 'Gallery' },
  { type: 'link', to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isPathActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const isGroupActive = (prefixes) =>
    prefixes.some((prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`));

  return (
    <>
      <header
        ref={navRef}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #D1CBD8',
          boxShadow: scrolled ? '0 2px 8px rgba(24, 21, 31, 0.035)' : 'none',
          transition: 'box-shadow 200ms ease',
        }}
      >
        <nav
          aria-label="Main Navigation"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '10px 24px',
            minHeight: '72px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
          className="navbar-inner"
        >
          {/* Brand Identity */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
              minWidth: 0,
            }}
            aria-label="EASC Department of Computer Science with Cyber Security Home"
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid #D1CBD8',
                backgroundColor: '#FAF5FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="brand-logo-wrap"
            >
              {!logoError ? (
                <img
                  src="/images/logo.png"
                  alt="EASC Department of Computer Science with Cyber Security Logo"
                  width="46"
                  height="46"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span style={{ fontWeight: 700, fontSize: '0.78rem', color: '#9333EA' }}>EASC</span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.08rem',
                  fontWeight: 700,
                  color: '#18151F',
                  lineHeight: 1.2,
                }}
                className="brand-title"
              >
                {SITE_INFO.collegeName}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: '#6B21A8',
                  lineHeight: 1.25,
                  letterSpacing: '0.01em',
                }}
                className="brand-subtitle"
              >
                {SITE_INFO.departmentName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
            className="desktop-nav"
          >
            {NAV_ITEMS.map((item) => {
              if (item.type === 'link') {
                const active = isPathActive(item.to);
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '8px 13px',
                        fontSize: '0.88rem',
                        fontWeight: active ? 600 : 500,
                        color: active ? '#6B21A8' : '#18151F',
                        borderRadius: '8px',
                        backgroundColor: active ? '#F3E8FF' : 'transparent',
                        position: 'relative',
                        whiteSpace: 'nowrap',
                      }}
                      className="nav-item-link"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              const active = isGroupActive(item.prefixes);
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '8px 13px',
                      fontSize: '0.88rem',
                      fontWeight: active ? 600 : 500,
                      color: active || isOpen ? '#6B21A8' : '#18151F',
                      backgroundColor: active ? '#F3E8FF' : 'transparent',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.label}
                    <ChevronDown
                      size={15}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.18s ease',
                        color: active || isOpen ? '#9333EA' : '#55515D',
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          paddingTop: '8px',
                          minWidth: '270px',
                          zIndex: 1100,
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #D1CBD8',
                            borderRadius: '10px',
                            boxShadow: '0 6px 18px rgba(24, 21, 31, 0.07)',
                            padding: '8px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                          }}
                        >
                          {item.items.map((sub) => {
                            const subActive = isPathActive(sub.to);
                            return (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                role="menuitem"
                                onClick={() => {
                                  setOpenDropdown(null);
                                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                                }}
                                style={{
                                  display: 'block',
                                  padding: '10px 12px',
                                  borderRadius: '8px',
                                  backgroundColor: subActive ? '#F3E8FF' : 'transparent',
                                  textDecoration: 'none',
                                }}
                                className="dropdown-sub-link"
                              >
                                <div
                                  style={{
                                    fontSize: '0.88rem',
                                    fontWeight: 600,
                                    color: subActive ? '#6B21A8' : '#18151F',
                                  }}
                                >
                                  {sub.label}
                                </div>
                                <div style={{ fontSize: '0.76rem', color: '#55515D', marginTop: '2px' }}>
                                  {sub.desc}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="hamburger-btn"
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              border: '1px solid #D1CBD8',
              backgroundColor: '#FFFFFF',
              color: '#18151F',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{
            height: '2px',
            backgroundColor: '#9333EA',
            transformOrigin: '0% 50%',
            scaleX,
          }}
        />

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{
                backgroundColor: '#FFFFFF',
                borderTop: '1px solid #D1CBD8',
                borderBottom: '1px solid #D1CBD8',
                padding: '16px 20px 24px',
                maxHeight: 'calc(100vh - 72px)',
                overflowY: 'auto',
              }}
              className="mobile-menu"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {NAV_ITEMS.map((item) => {
                  if (item.type === 'link') {
                    const active = isPathActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        style={{
                          padding: '11px 14px',
                          borderRadius: '8px',
                          fontSize: '0.95rem',
                          fontWeight: active ? 600 : 500,
                          color: active ? '#6B21A8' : '#18151F',
                          backgroundColor: active ? '#F3E8FF' : 'transparent',
                        }}
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label} style={{ padding: '6px 0' }}>
                      <div
                        style={{
                          padding: '6px 14px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: '#9333EA',
                        }}
                      >
                        {item.label}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {item.items.map((sub) => {
                          const subActive = isPathActive(sub.to);
                          return (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              style={{
                                padding: '10px 14px 10px 22px',
                                borderRadius: '8px',
                                fontSize: '0.92rem',
                                fontWeight: subActive ? 600 : 500,
                                color: subActive ? '#6B21A8' : '#18151F',
                                backgroundColor: subActive ? '#F3E8FF' : 'transparent',
                              }}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <style>{`
        .nav-item-link:hover,
        .dropdown-sub-link:hover {
          background-color: #F8F7FA !important;
          color: #6B21A8 !important;
        }
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: inline-flex !important; }
        }
        @media (min-width: 961px) {
          .mobile-menu { display: none !important; }
          .hamburger-btn { display: none !important; }
        }
        @media (max-width: 560px) {
          .navbar-inner { padding: 10px 16px !important; }
          .brand-title { font-size: 0.92rem !important; }
          .brand-subtitle { font-size: 0.65rem !important; }
          .brand-logo-wrap { width: 40px !important; height: 40px !important; }
        }
      `}</style>
    </>
  );
}

import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  MapPin,
  Network,
  Phone,
  Search,
  Shield,
  Terminal,
  Users,
} from 'lucide-react';
import Hero from '../components/Hero/Hero';
import FacultyDetailModal from '../components/UI/FacultyDetailModal';
import MilestoneTimeline from '../components/UI/MilestoneTimeline';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import {
  AEO_FAQS,
  ANNOUNCEMENTS,
  FACULTY_MEMBERS,
  FEATURED_ACTIVITIES,
  LAB_SPACES,
  MILESTONES,
  PROGRAMMES,
  PUBLICATIONS,
  SITE_INFO,
} from '../data/departmentData';
import { BATCHES } from './batch/batchData';

const TOTAL_STUDENTS = BATCHES.reduce((sum, b) => sum + b.students.length, 0);

export default function HomePage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);

  const [openFaq, setOpenFaq] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elem = document.querySelector(location.hash);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
  }, [location]);

  const hod = FACULTY_MEMBERS.find((f) => f.isHod);
  const otherFaculty = FACULTY_MEMBERS.filter((f) => !f.isHod);
  const programme = PROGRAMMES[0];

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: AEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Erode Arts Cyber Security Department – Erode Arts and Science College (EASC)"
        description="Official website of the Cyber Security Department at Erode Arts and Science College (EASC), Erode, Tamil Nadu. Explore B.Sc Computer Science (Cyber Security), faculty, security laboratories, student batches, and publications."
        keywords="Erode Arts, Erode Arts Cyber Security Department, Cyber Security Department Erode Arts, Erode Arts and Science College Cyber Security, EASC Cyber Security, B.Sc Cyber Security Erode"
        path="/"
        image="/images/banner/banner1.jpg"
        imageAlt="Department of Computer Science with Cyber Security at Erode Arts and Science College, Erode"
        jsonLd={faqSchema}
      />

      {/* 1. Editorial Hero */}
      <Hero />

      {/* 2. Department Introduction */}
      <section className="section-pad" aria-labelledby="intro-heading">
        <div className="container">
          <div className="intro-split">
            <div>
              <div data-gsap="text" className="section-label">Department Introduction</div>
              <h2
                id="intro-heading"
                data-gsap="heading"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.85rem, 3vw, 2.45rem)',
                  marginBottom: '18px',
                }}
              >
                Advancing Cybersecurity Education at Erode Arts and Science College
              </h2>
              <p data-gsap="text">
                The <strong>Department of Computer Science with Cyber Security</strong> at{' '}
                <strong>Erode Arts and Science College (EASC)</strong> prepares undergraduates in
                ethical hacking, network defense, digital forensics, and secure software engineering.
              </p>

              {/* Core Focus Tiles */}
              <div data-gsap="stagger" className="intro-focus-grid" style={{ marginTop: '20px' }}>
                {[
                  {
                    icon: Lock,
                    title: 'Ethical Hacking & VAPT',
                    desc: 'Vulnerability & systems auditing',
                  },
                  {
                    icon: Network,
                    title: 'Network Defense',
                    desc: 'Packet & Sophos firewall security',
                  },
                  {
                    icon: Search,
                    title: 'Digital Forensics',
                    desc: 'Autopsy & incident workflows',
                  },
                  {
                    icon: Layers,
                    title: 'Cloud & Cryptography',
                    desc: 'Encryption & secure architecture',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      data-gsap-item
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="dept-card"
                      style={{
                        backgroundColor: '#F8F7FA',
                        padding: '14px',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          backgroundColor: '#F3E8FF',
                          color: '#9333EA',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={17} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <h3 style={{ fontSize: '0.92rem', color: '#18151F', marginBottom: '2px' }}>{item.title}</h3>
                        <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.4 }}>{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div data-gsap="text" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                <Link to="/about" className="btn btn-primary">
                  <span>About Department</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/objective" className="btn btn-secondary">
                  <span>Objectives</span>
                </Link>
              </div>
            </div>

            {/* Structured Institutional Profile Card with Highlight Metrics */}
            <aside
              data-gsap="text"
              aria-label="Department Quick Reference"
              className="dept-panel"
              style={{
                padding: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.09em',
                    color: '#6B21A8',
                  }}
                >
                  Department Snapshot
                </span>
                <span className="tag-pill tag-pill-purple" style={{ fontSize: '0.72rem' }}>
                  EASC Erode
                </span>
              </div>

              {/* 2x2 Key Metrics Grid */}
              <div
                data-gsap="stagger"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '12px',
                  marginBottom: '18px',
                }}
              >
                {[
                  { value: `${TOTAL_STUDENTS}`, label: 'Student Records', icon: Users },
                  { value: `${FACULTY_MEMBERS.length}`, label: 'Faculty & Staff', icon: GraduationCap },
                  { value: '40', label: 'Core i5 Nodes', icon: Cpu },
                  { value: '3 Yrs', label: 'B.Sc Degree', icon: Award },
                ].map((metric) => {
                  const MetricIcon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      data-gsap-item
                      className="dept-panel"
                      style={{
                        backgroundColor: '#F8F7FA',
                        padding: '13px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.65rem',
                            fontWeight: 700,
                            color: '#9333EA',
                            lineHeight: 1.05,
                          }}
                        >
                          {metric.value}
                        </div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#55515D', marginTop: '3px' }}>
                          {metric.label}
                        </div>
                      </div>
                      <MetricIcon size={18} color="#9333EA" style={{ opacity: 0.7, flexShrink: 0 }} />
                    </div>
                  );
                })}
              </div>

              <dl style={{ margin: 0, borderTop: '1px solid #D1CBD8' }}>
                {[
                  { term: 'Institution', val: SITE_INFO.collegeName },
                  { term: 'Department', val: 'CS with Cyber Security' },
                  { term: 'Location', val: 'Erode, Tamil Nadu – 638009' },
                  { term: 'Programme', val: 'B.Sc Computer Science (Cyber Security)' },
                ].map((row, idx, arr) => (
                  <div
                    key={row.term}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '16px',
                      padding: '10px 0',
                      borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #D1CBD8',
                      fontSize: '0.86rem',
                    }}
                  >
                    <dt style={{ fontWeight: 600, color: '#55515D', flexShrink: 0 }}>{row.term}</dt>
                    <dd style={{ margin: 0, fontWeight: 600, color: '#18151F', textAlign: 'right' }}>
                      {row.val}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Academic Programmes */}
      <section className="section-pad-alt" aria-labelledby="programme-heading">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Academic Programmes</div>
            <h2 id="programme-heading" data-gsap="heading">Undergraduate Degree Programme</h2>
            <p data-gsap="text">
              Three-year degree combining computer science foundations with hands-on cybersecurity training.
            </p>
          </div>

          <article
            data-gsap="text"
            className="dept-panel"
            style={{
              padding: '28px',
            }}
          >
            <div className="programme-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <span className="tag-pill tag-pill-purple">Full-Time Degree</span>
                  <span className="tag-pill">{programme.duration}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', marginBottom: '10px' }}>
                  {programme.name}
                </h3>
                <p style={{ fontSize: '0.94rem', marginBottom: '18px' }}>
                  Specialized training in ethical hacking, network defense, digital forensics, cryptography, and cloud security.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  <div className="dept-panel" style={{ padding: '12px 14px', backgroundColor: '#F8F7FA' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6B21A8' }}>
                      Duration
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#18151F', marginTop: '2px' }}>
                      3 Years (6 Semesters)
                    </div>
                  </div>
                  <div className="dept-panel" style={{ padding: '12px 14px', backgroundColor: '#F8F7FA' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6B21A8' }}>
                      Eligibility
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#18151F', marginTop: '2px' }}>
                      10+2 HSC (55%+ Aggregate)
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6B21A8', marginBottom: '10px' }}>
                  Core Focus Areas
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '18px' }}>
                  {programme.curriculumAreas.slice(0, 8).map((area) => (
                    <div
                      key={area}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '7px',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: '#18151F',
                      }}
                    >
                      <CheckCircle2 size={15} color="#9333EA" style={{ flexShrink: 0 }} />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6B21A8', marginBottom: '8px' }}>
                  Career Pathways
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {programme.careerPaths.slice(0, 4).map((role) => (
                    <span key={role} className="tag-pill" style={{ fontSize: '0.76rem' }}>
                      {role}
                    </span>
                  ))}
                </div>
                <Link to="/objective" style={{ fontSize: '0.88rem', fontWeight: 600, color: '#9333EA', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>Explore full curriculum &amp; objectives</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Why Study Cyber Security? */}
      <section className="section-pad" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Academic Advantage</div>
            <h2 id="why-heading" data-gsap="heading">Why Study Cyber Security at EASC?</h2>
            <p data-gsap="text">
              Four visual pillars driving practical competency and career readiness.
            </p>
          </div>

          <div data-gsap="stagger" className="pillars-grid">
            {[
              {
                num: '01',
                icon: GraduationCap,
                title: 'Qualified Faculty & Mentorship',
                summary: 'Guided by a Ph.D.-qualified HOD and dedicated teaching & lab staff.',
                tags: ['Ph.D. Leadership', 'CEH & OSCP Guidance'],
              },
              {
                num: '02',
                icon: Cpu,
                title: 'Specialized Security Labs',
                summary: '40 Intel Core i5 systems with Sophos firewall and Gigabit switching.',
                tags: ['Wireshark & Nmap', 'Autopsy Forensics'],
              },
              {
                num: '03',
                icon: Terminal,
                title: 'Workshops & Student Research',
                summary: 'Ethical Hacking workshops, awareness drives, and student magazine.',
                tags: ['Technical Exhibitions', 'Cyber Magazine'],
              },
              {
                num: '04',
                icon: Briefcase,
                title: 'Career & Placement Readiness',
                summary: 'Focused preparation for SOC Analyst, VAPT, and Network Engineer roles.',
                tags: ['Mock Interviews', '2022–2026 Alumni'],
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.num}
                  data-gsap-item
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="dept-card"
                  style={{
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                    height: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '10px',
                          backgroundColor: '#F3E8FF',
                          color: '#9333EA',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#9333EA', letterSpacing: '0.07em' }}>
                          PILLAR {pillar.num}
                        </div>
                        <h3 style={{ fontSize: '1.08rem', color: '#18151F' }}>{pillar.title}</h3>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.88rem', margin: 0 }}>{pillar.summary}</p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {pillar.tags.map((tag) => (
                      <span key={tag} className="tag-pill" style={{ fontSize: '0.74rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Department Achievements & Milestones */}
      <section className="section-pad-alt" aria-labelledby="achievements-heading">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Department Achievements</div>
            <h2 id="achievements-heading" data-gsap="heading">Growth &amp; Institutional Milestones</h2>
          </div>

          <MilestoneTimeline items={MILESTONES} cardBackground="#FFFFFF" />
        </div>
      </section>

      {/* 6. Faculty Highlights */}
      <section id="faculty" className="section-pad" aria-labelledby="faculty-heading">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
              marginBottom: '28px',
            }}
          >
            <div>
              <div data-gsap="text" className="section-label">Faculty Highlights</div>
              <h2
                id="faculty-heading"
                data-gsap="heading"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.85rem, 3.2vw, 2.45rem)' }}
              >
                Academic Leadership &amp; Teaching Faculty
              </h2>
            </div>
            <Link data-gsap="text" to="/faculty" className="btn btn-secondary">
              <span>Full Faculty Directory</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* HOD Spotlight */}
          {hod && (
            <div
              className="hod-editorial-card dept-panel"
              style={{
                backgroundColor: '#F8F7FA',
                padding: '28px',
                marginBottom: '24px',
              }}
            >
              <div
                data-gsap="image"
                style={{ width: '160px', height: '192px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #D1CBD8', backgroundColor: '#FFFFFF' }}
              >
                <img
                  src={hod.photo}
                  alt={`${hod.name}, ${hod.designation}`}
                  width="160"
                  height="192"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>

              <div data-gsap="text">
                <span className="tag-pill tag-pill-purple" style={{ marginBottom: '12px' }}>
                  {hod.role}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', marginBottom: '4px' }}>
                  {hod.name}
                </h3>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#6B21A8', marginBottom: '12px' }}>
                  {hod.designation} · {hod.qualification}
                </div>
                <p style={{ maxWidth: '680px', marginBottom: '18px' }}>{hod.bio}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedFaculty(hod)}
                    className="btn btn-primary"
                  >
                    View Academic Profile
                  </button>
                  <span style={{ fontSize: '0.84rem', color: '#55515D' }}>
                    Specialization: <strong style={{ color: '#18151F' }}>{hod.areaOfSpecialization}</strong> · {hod.publications}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Teaching & Lab Faculty Grid */}
          <div data-gsap="stagger" className="faculty-four-grid">
            {otherFaculty.map((member) => (
              <motion.article
                key={member._id}
                data-gsap-item
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="academic-card"
                style={{ padding: '22px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', height: '100%' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px', minHeight: '72px' }}>
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.designation}`}
                    width="64"
                    height="64"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: '50% 18%',
                      filter: 'contrast(1.04) saturate(1.05)',
                      imageRendering: '-webkit-optimize-contrast',
                      border: '1px solid #D1CBD8',
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#9333EA', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {member.designation}
                    </div>
                    <h3 style={{ fontSize: '1.04rem', marginTop: '2px' }}>{member.name}</h3>
                    <div style={{ fontSize: '0.8rem', color: '#55515D' }}>{member.qualification}</div>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', marginBottom: '16px', flex: 1 }}>
                  Area: <strong style={{ color: '#18151F' }}>{member.areaOfSpecialization}</strong>
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedFaculty(member)}
                  className="btn btn-ghost-purple"
                  style={{ width: '100%', padding: '8px 14px', fontSize: '0.84rem' }}
                >
                  View Details
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Laboratory Infrastructure */}
      <section className="section-pad-alt" aria-labelledby="labs-heading">
        <div className="container">
          <div className="lab-home-split">
            <div>
              <div data-gsap="text" className="section-label">Laboratory Infrastructure</div>
              <h2
                id="labs-heading"
                data-gsap="heading"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', marginBottom: '14px' }}
              >
                Specialized Computing, Networking &amp; Security Labs
              </h2>
              <p data-gsap="text">
                Students train on 40 Intel Core i5 11th Gen workstations running Windows 11 Pro,
                connected via 24-port Gigabit switches and protected by a Sophos next-generation
                hardware firewall appliance.
              </p>
              <ul data-gsap="text" style={{ margin: '18px 0 24px', paddingLeft: '18px', color: '#55515D', fontSize: '0.92rem', lineHeight: 1.8 }}>
                <li>
                  <strong style={{ color: '#18151F' }}>Cyber Security &amp; Forensics:</strong> Nmap, Zenmap, Wireshark, and Autopsy Digital Forensics
                </li>
                <li>
                  <strong style={{ color: '#18151F' }}>Networking Simulation:</strong> Cisco Packet Tracer, SNMP monitoring, and Gigabit LAN labs
                </li>
                <li>
                  <strong style={{ color: '#18151F' }}>Software &amp; Databases:</strong> Python, Visual Basic 6.0, Oracle DB, VS Code, Android Studio, XAMPP
                </li>
              </ul>
              <Link data-gsap="text" to="/lab" className="btn btn-primary">
                <span>Explore Full Lab Specifications</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div data-gsap="stagger" className="lab-photo-mosaic">
              {LAB_SPACES.map((lab) => (
                <motion.div key={lab.id} data-gsap-item whileHover={{ y: -4 }} transition={{ duration: 0.2 }} style={{ height: '100%' }}>
                  <Link
                    to="/lab"
                    className="dept-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#F8F7FA' }}>
                      <img
                        src={lab.image}
                        alt={lab.title}
                        width="320"
                        height="200"
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
                        className="hover-zoom-img"
                      />
                    </div>
                    <div style={{ padding: '10px 12px', fontSize: '0.82rem', fontWeight: 600, color: '#18151F' }}>
                      {lab.title}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Department Activities & Events */}
      <section className="section-pad" aria-labelledby="activities-heading">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
              marginBottom: '28px',
            }}
          >
            <div>
              <div data-gsap="text" className="section-label">Campus &amp; Technical Events</div>
              <h2
                id="activities-heading"
                data-gsap="heading"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.85rem, 3.2vw, 2.45rem)' }}
              >
                Department Activities &amp; Workshops
              </h2>
            </div>
            <Link data-gsap="text" to="/gallery" className="btn btn-secondary">
              <span>View Complete Photo Gallery</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div data-gsap="stagger" className="activities-grid">
            {FEATURED_ACTIVITIES.map((act) => (
              <motion.article
                key={act.title}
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
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#F8F7FA' }}>
                  <img
                    src={act.image}
                    alt={`${act.title} — EASC Cyber Security Department`}
                    width="400"
                    height="250"
                    loading="lazy"
                    className="hover-zoom-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
                  />
                </div>
                <div style={{ padding: '18px 20px', flex: 1 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#9333EA', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>
                    {act.category}
                  </div>
                  <h3 style={{ fontSize: '1.04rem', marginBottom: '6px' }}>{act.title}</h3>
                  <p style={{ fontSize: '0.86rem', margin: 0 }}>{act.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Student Publications & Magazine */}
      <section className="section-pad-alt" aria-labelledby="magazine-heading">
        <div className="container">
          <div className="magazine-editorial-split">
            <div>
              <div data-gsap="text" className="section-label">Student Publications &amp; Magazine</div>
              <h2
                id="magazine-heading"
                data-gsap="heading"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', marginBottom: '14px' }}
              >
                {PUBLICATIONS.featured.title}
              </h2>
              <p data-gsap="text">{PUBLICATIONS.featured.description}</p>

              <div data-gsap="text" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', margin: '18px 0 24px', fontSize: '0.86rem', fontWeight: 600, color: '#18151F' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={15} color="#9333EA" /> {PUBLICATIONS.featured.date}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={15} color="#9333EA" /> {PUBLICATIONS.featured.pages}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <BookOpen size={15} color="#9333EA" /> {PUBLICATIONS.featured.editor}
                </span>
              </div>

              <div data-gsap="text" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={PUBLICATIONS.featured.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Open July 2026 Magazine (PDF)</span>
                  <ExternalLink size={15} />
                </a>
                <Link to="/magazine" className="btn btn-secondary">
                  <span>View Magazine Page</span>
                </Link>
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
                  maxWidth: '300px',
                  width: '100%',
                  overflow: 'hidden',
                }}
                aria-label="Open Cyber Security Magazine July 2026 PDF"
              >
                <img
                  src={PUBLICATIONS.featured.coverImage}
                  alt="Cover of EASC Cyber Security Magazine – July 2026 Edition"
                  width="300"
                  height="420"
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Latest Announcements & AEO FAQ */}
      <section className="section-pad" aria-labelledby="announcements-heading">
        <div className="container">
          <div className="section-header">
            <div data-gsap="text" className="section-label">Announcements</div>
            <h2 id="announcements-heading" data-gsap="heading">Latest Department Notices</h2>
          </div>

          <div data-gsap="stagger" className="announcements-grid" style={{ marginBottom: '44px' }}>
            {ANNOUNCEMENTS.map((ann) => (
              <motion.article
                key={ann.id}
                data-gsap-item
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="dept-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  height: '100%',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
                    <span className="tag-pill tag-pill-purple">{ann.tag}</span>
                    <span style={{ fontSize: '0.78rem', color: '#55515D', fontWeight: 500 }}>{ann.date}</span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '8px' }}>{ann.title}</h3>
                  <p style={{ fontSize: '0.88rem', margin: 0 }}>{ann.summary}</p>
                </div>
                <Link to={ann.to} style={{ fontSize: '0.86rem', fontWeight: 600, color: '#9333EA', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <span>{ann.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </motion.article>
            ))}
          </div>

          {/* AEO Direct-Answer FAQ Section */}
          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <div className="section-header centered">
              <div data-gsap="text" className="section-label">Frequently Asked Questions</div>
              <h2 data-gsap="heading">Department Information &amp; Admissions FAQ</h2>
              <p data-gsap="text">
                Clear, verified answers to common questions about the EASC Cyber Security Department,
                facilities, curriculum, and admissions.
              </p>
            </div>

            <div data-gsap="stagger" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {AEO_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    data-gsap-item
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: isOpen ? '1px solid #9333EA' : '1px solid #D1CBD8',
                      borderRadius: '10px',
                      boxShadow: isOpen ? '0 6px 18px rgba(147, 51, 234, 0.07)' : '0 2px 8px rgba(24, 21, 31, 0.035)',
                      transition: 'border-color 200ms ease, box-shadow 200ms ease',
                      overflow: 'hidden',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        style={{
                          width: '100%',
                          padding: '18px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '16px',
                          textAlign: 'left',
                          backgroundColor: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: isOpen ? '#6B21A8' : '#18151F',
                          fontSize: '0.98rem',
                          fontWeight: 600,
                        }}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            flexShrink: 0,
                            color: '#9333EA',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div
                            style={{
                              padding: '14px 20px 18px',
                              fontSize: '0.93rem',
                              color: '#55515D',
                              lineHeight: 1.7,
                              borderTop: '1px solid #D1CBD8',
                            }}
                          >
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Contact & Location Summary */}
      <section className="section-pad-alt" aria-labelledby="contact-summary-heading">
        <div className="container">
          <div
            className="contact-summary-box dept-panel"
            style={{
              backgroundColor: '#FFFFFF',
              padding: '32px',
            }}
          >
            <div>
              <div data-gsap="text" className="section-label">Contact &amp; Campus Location</div>
              <h2
                id="contact-summary-heading"
                data-gsap="heading"
                style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', marginBottom: '12px' }}
              >
                Visit or Contact the Department
              </h2>
              <p data-gsap="text" style={{ maxWidth: '540px', marginBottom: '22px' }}>
                Prospective students, parents, and industry partners are welcome to reach out for
                B.Sc Cyber Security admissions guidance, laboratory visits, and academic enquiries.
              </p>

              <div data-gsap="text" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to="/contact" className="btn btn-primary">
                  <span>Open Contact Form</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div
              data-gsap="text"
              className="dept-panel"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem' }}>
                <MapPin size={18} color="#9333EA" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, color: '#18151F' }}>{SITE_INFO.collegeName}</div>
                  <div style={{ color: '#55515D' }}>
                    {SITE_INFO.departmentName}, Erode, Tamil Nadu – 638009
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
                <Phone size={17} color="#9333EA" style={{ flexShrink: 0 }} />
                <a href={SITE_INFO.phoneHref} style={{ fontWeight: 600, color: '#18151F' }}>
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
                <Mail size={17} color="#9333EA" style={{ flexShrink: 0 }} />
                <a href={`mailto:${SITE_INFO.email}`} style={{ fontWeight: 600, color: '#18151F' }}>
                  {SITE_INFO.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem' }}>
                <Shield size={16} color="#9333EA" style={{ flexShrink: 0 }} />
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600, color: '#9333EA' }}
                >
                  Open Campus Location on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedFaculty && (
          <FacultyDetailModal faculty={selectedFaculty} onClose={() => setSelectedFaculty(null)} />
        )}
      </AnimatePresence>

      <style>{`
        a:hover .hover-zoom-img,
        article:hover .hover-zoom-img {
          transform: scale(1.04);
        }
        .intro-split,
        .programme-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 32px;
          align-items: center;
        }
        .lab-home-split,
        .contact-summary-box {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
          align-items: center;
        }
        .magazine-editorial-split {
          display: grid;
          grid-template-columns: 1fr 290px;
          gap: 36px;
          align-items: center;
        }
        .intro-focus-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          align-items: stretch;
        }
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          align-items: stretch;
        }
        .hod-editorial-card {
          display: grid;
          grid-template-columns: 160px 1fr;
          gap: 28px;
          align-items: center;
        }
        .faculty-four-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .lab-photo-mosaic {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          align-items: stretch;
        }
        .activities-grid,
        .announcements-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: stretch;
        }
        @media (max-width: 1024px) {
          .faculty-four-grid { grid-template-columns: repeat(2, 1fr); }
          .activities-grid { grid-template-columns: repeat(2, 1fr); }
          .announcements-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 860px) {
          .intro-split,
          .programme-grid,
          .lab-home-split,
          .magazine-editorial-split,
          .contact-summary-box,
          .pillars-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .hod-editorial-card {
            grid-template-columns: 1fr;
            text-align: left;
          }
        }
        @media (max-width: 520px) {
          .intro-focus-grid,
          .faculty-four-grid,
          .lab-photo-mosaic,
          .activities-grid {
            grid-template-columns: 1fr;
          }
          .contact-summary-box {
            padding: 22px 18px !important;
          }
        }
      `}</style>
    </div>
  );
}

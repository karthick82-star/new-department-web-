import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, CheckCircle2, Cpu, GraduationCap, Terminal } from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { SITE_INFO } from '../data/departmentData';

const ABOUT_STRENGTHS = [
  {
    num: '01',
    icon: GraduationCap,
    title: 'Qualified Faculty & Mentorship',
    summary: 'Ph.D.-led academic mentorship and guided preparation for CEH, Security+, and OSCP.',
    tags: ['Ph.D. Leadership', 'Project Mentors'],
  },
  {
    num: '02',
    icon: Cpu,
    title: '40-System Security & Network Labs',
    summary: 'Intel Core i5 workstations with Sophos firewall, Gigabit switches, and forensic tools.',
    tags: ['Wireshark & Nmap', 'Autopsy Forensics'],
  },
  {
    num: '03',
    icon: Terminal,
    title: 'Workshops & Student Research',
    summary: 'Ethical Hacking workshops, Cyber Crime Awareness drives, and student magazine.',
    tags: ['Technical Exhibitions', 'Cyber Magazine'],
  },
  {
    num: '04',
    icon: Briefcase,
    title: 'Career & Placement Readiness',
    summary: 'Mock interviews and technical readiness for SOC Analyst, VAPT, and Network roles.',
    tags: ['Placement Prep', '2022–2026 Alumni'],
  },
];

const DEPARTMENT_VIDEOS = [
  {
    title: 'Department Highlights & Athletics',
    description: 'Highlights of student sports competitions, athletic meets, and department activities.',
    src: '/videos/dept-video-1.mp4',
    poster: '/images/banner/banner1.jpg',
  },
  {
    title: 'Pongal Celebrations & Cultural Fest',
    description: 'Traditional Pongal festival celebrations, cultural programmes, and department festivities.',
    src: '/videos/pongal-cultural.mp4',
    poster: '/images/gallery images/pongal2.jpeg',
  },
  {
    title: 'College Campus & Infrastructure',
    description: 'Overview of Erode Arts and Science College campus and department facilities.',
    src: '/videos/college-overview.mp4',
    poster: '/images/banner/banner2.jpg',
  },
];

export default function AboutPage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);

  const videoSchemas = DEPARTMENT_VIDEOS.map((vid) => ({
    '@type': 'VideoObject',
    name: `${vid.title} – Erode Arts Cyber Security Department`,
    description: vid.description,
    thumbnailUrl: `${SITE_INFO.siteUrl}${vid.poster}`,
    contentUrl: `${SITE_INFO.siteUrl}${vid.src}`,
    uploadDate: '2026-07-01',
    publisher: {
      '@id': `${SITE_INFO.siteUrl}/#department`,
    },
  }));

  return (
    <div ref={pageRef}>
      <SeoHead
        title="About Erode Arts Cyber Security Department | EASC Erode"
        description="Learn about the Department of Computer Science with Cyber Security at Erode Arts and Science College (EASC) — our vision, mission, milestones, and campus highlights in Erode, Tamil Nadu."
        keywords="About Erode Arts Cyber Security Department, Erode Arts and Science College Cyber Security, EASC Vision Mission, Cyber Security College Erode"
        path="/about"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Department', to: '/about' },
        ]}
        jsonLd={videoSchemas}
      />

      <PageHero
        badge="Department Overview"
        title="About the Department"
        subtitle="Vision, mission, academic milestones, and campus life of the Department of Computer Science with Cyber Security at Erode Arts and Science College."
      />

      {/* Who We Are */}
      <section className="section-pad">
        <div className="container">
          <div className="about-intro-grid">
            <div>
              <div data-gsap="text" className="section-label">Our Story</div>
              <h2 data-gsap="heading" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3vw, 2.35rem)', marginBottom: '16px' }}>
                Educating Ethical Digital Defenders in Erode
              </h2>
              <p data-gsap="text">
                The <strong>{SITE_INFO.departmentName}</strong> at{' '}
                <strong>{SITE_INFO.collegeName}</strong> focuses on developing skilled
                cybersecurity graduates with strong computer science foundations and ethical
                responsibility.
              </p>
              <p data-gsap="text">
                Our department was established to address the growing demand for cybersecurity
                talent across India and globally. We combine structured undergraduate coursework
                with practical laboratory training, workshops, seminars, and project mentorship.
              </p>
              <ul data-gsap="stagger" style={{ listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  'Dedicated Computer, Networking, and Cyber Security Laboratories',
                  'Hands-on workshops on Ethical Hacking, Cyber Crime Awareness, and DigiLocker',
                  'Faculty mentorship for CEH, OSCP, and CompTIA Security+ preparation',
                  'Student-authored Cyber Security Magazine publication',
                ].map((item) => (
                  <li key={item} data-gsap-item style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.93rem', color: '#18151F', fontWeight: 500 }}>
                    <CheckCircle2 size={18} color="#9333EA" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-gsap="parallax">
              <figure
                data-gsap="image"
                className="dept-panel"
                style={{
                  margin: 0,
                  backgroundColor: '#F8F7FA',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/images/banner/banner2.jpg"
                  alt="Students and faculty at Erode Arts and Science College Department of Computer Science with Cyber Security"
                  width="600"
                  height="380"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption style={{ padding: '16px 20px', fontSize: '0.86rem', color: '#55515D', borderTop: '1px solid #D1CBD8', backgroundColor: '#FFFFFF' }}>
                  Interactive learning, workshops, and student engagement at {SITE_INFO.collegeName}.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Vision & Mission */}
          <div data-gsap="stagger" className="vm-two-col" style={{ marginTop: '36px' }}>
            <motion.article data-gsap-item whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="academic-card">
              <div className="section-label">Vision</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', marginBottom: '12px' }}>
                Our Vision
              </h3>
              <p>
                To be a recognized center of excellence in Cyber Security education, producing
                technically proficient and ethically grounded professionals who safeguard modern
                digital infrastructure.
              </p>
              <ul style={{ margin: '14px 0 0', paddingLeft: '18px', fontSize: '0.9rem', color: '#55515D', lineHeight: 1.75 }}>
                <li>Excellence in academic teaching and applied security research</li>
                <li>Strong regional and national recognition in cybersecurity education</li>
                <li>Nurturing innovation, problem-solving, and ethical leadership</li>
              </ul>
            </motion.article>

            <motion.article data-gsap-item whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="academic-card">
              <div className="section-label">Mission</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', marginBottom: '12px' }}>
                Our Mission
              </h3>
              <p>
                To impart quality education in Cyber Security through an evolving curriculum,
                dedicated laboratory practice, and industry collaboration — empowering students to
                meet the demands of the digital security landscape.
              </p>
              <ul style={{ margin: '14px 0 0', paddingLeft: '18px', fontSize: '0.9rem', color: '#55515D', lineHeight: 1.75 }}>
                <li>Delivering industry-aligned undergraduate instruction</li>
                <li>Fostering research, publications, and project development</li>
                <li>Building ethical security professionals committed to digital safety</li>
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Department Video Showcase */}
      <section className="section-pad-alt" aria-labelledby="videos-heading">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Campus Highlights</div>
            <h2 id="videos-heading" data-gsap="heading">Department &amp; Campus in Action</h2>
            <p data-gsap="text">Explore campus infrastructure, sports meets, and cultural celebrations.</p>
          </div>

          <div data-gsap="stagger" className="about-videos-grid">
            {DEPARTMENT_VIDEOS.map((vid) => (
              <motion.article
                key={vid.title}
                data-gsap-item
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="dept-card"
                style={{
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster={vid.poster}
                  src={vid.src}
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    backgroundColor: '#18151F',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div style={{ padding: '16px 18px', flex: 1 }}>
                  <h3 style={{ fontSize: '1.02rem', marginBottom: '6px' }}>{vid.title}</h3>
                  <p style={{ fontSize: '0.86rem', margin: 0 }}>{vid.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose & Milestones */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Department Strengths</div>
            <h2 data-gsap="heading">Why Choose Our Department</h2>
          </div>

          <div data-gsap="stagger" className="vm-two-col">
            {ABOUT_STRENGTHS.map((pillar) => {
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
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
                        <h3 style={{ fontSize: '1.06rem', color: '#18151F' }}>{pillar.title}</h3>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.88rem', margin: 0, lineHeight: 1.55 }}>{pillar.summary}</p>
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

          <div data-gsap="text" style={{ marginTop: '32px', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/faculty" className="btn btn-primary">
                <span>Meet Our Faculty</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Contact Department</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .about-intro-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
          align-items: center;
        }
        .vm-two-col {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        .about-videos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-items: stretch;
        }
        @media (max-width: 1024px) {
          .about-videos-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 820px) {
          .about-intro-grid,
          .vm-two-col { grid-template-columns: 1fr; }
        }
        @media (max-width: 520px) {
          .about-videos-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

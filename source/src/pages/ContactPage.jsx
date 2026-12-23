import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/UI/PageHero';
import SeoHead from '../components/SEO/SeoHead';
import { contactAPI } from '../utils/api';
import { trackEvent } from '../utils/analytics';
import { useGsapScrollAnimations } from '../hooks/useGsapScrollAnimations';
import { SITE_INFO } from '../data/departmentData';

const ENQUIRY_TYPES = [
  { value: '', label: '— Select enquiry type —' },
  { value: 'admission', label: 'Admission Enquiry' },
  { value: 'courses', label: 'Course Information' },
];

const CONTACT_FAQS = [
  {
    q: 'When do admissions open for 2026–27?',
    a: 'Admissions for 2026–27 are open on a rolling basis until seats are filled. Contact us via WhatsApp, phone, or email for current seat availability.',
  },
  {
    q: 'What is the eligibility for B.Sc Cyber Security?',
    a: 'Candidates must have completed 10+2 (HSC) from a recognized board with a minimum of 55% aggregate. Students from Science, Commerce, or Arts streams are eligible.',
  },
  {
    q: 'Do you offer placement assistance?',
    a: 'Yes — the department provides placement guidance including mock interviews, aptitude preparation, communication training, and industry-oriented skill development.',
  },
  {
    q: 'Can prospective students visit the department labs?',
    a: 'Yes. Prospective students and parents are welcome for guided laboratory visits during college working hours. Please contact us in advance to schedule a visit.',
  },
  {
    q: 'Which certifications can students pursue alongside the degree?',
    a: 'Faculty guide interested students toward CEH, CompTIA Security+, CISSP, OSCP, and AWS Security Specialty preparation.',
  },
  {
    q: 'How quickly will I receive a response to my enquiry?',
    a: 'WhatsApp queries are typically answered within 2 hours on working days and email enquiries within 24 hours. For urgent matters, call +91 8667316956 during office hours.',
  },
];

const INIT = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.78rem',
  fontWeight: 700,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: '#18151F',
  marginBottom: '6px',
};

const inputBaseStyle = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: '10px',
  border: '1px solid #D1CBD8',
  fontSize: '0.94rem',
  color: '#18151F',
  backgroundColor: '#FFFFFF',
  transition: 'border-color 200ms ease, box-shadow 200ms ease',
};

export default function ContactPage() {
  const pageRef = useRef(null);
  useGsapScrollAnimations(pageRef);

  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    const first = form.firstName.trim();
    const last = form.lastName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const msg = form.message.trim();

    if (!first) errs.firstName = 'First name is required.';
    else if (first.length > 80) errs.firstName = 'First name must be 80 characters or fewer.';

    if (!last) errs.lastName = 'Last name is required.';
    else if (last.length > 80) errs.lastName = 'Last name must be 80 characters or fewer.';

    if (!email) errs.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      errs.email = 'Please enter a valid email address.';
    }

    if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }

    if (!form.subject) errs.subject = 'Please select an enquiry type.';

    if (!msg) errs.message = 'Message is required.';
    else if (msg.length < 10) errs.message = 'Message must be at least 10 characters.';
    else if (msg.length > 2000) errs.message = 'Message must be 2000 characters or fewer.';

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await contactAPI.submit({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject,
        message: form.message.trim(),
        website: form.website,
      });
      trackEvent('contact_form_submit', { enquiry_type: form.subject });
      setSubmitted(true);
      toast.success("Message sent! We'll respond within 24 hours.");
    } catch (err) {
      toast.error(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactSchemas = [
    {
      '@type': 'ContactPage',
      name: 'Contact Erode Arts Cyber Security Department',
      url: `${SITE_INFO.siteUrl}/contact`,
      mainEntity: { '@id': `${SITE_INFO.siteUrl}/#department` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: CONTACT_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Contact & Admissions Enquiry | Erode Arts Cyber Security"
        description="Contact the Department of Computer Science with Cyber Security at Erode Arts and Science College (EASC), Erode, Tamil Nadu – 638009. Call +91 8667316956 or submit an admissions enquiry."
        keywords="Erode Arts Cyber Security Contact, Erode Arts Admission Enquiry, EASC Cyber Security Phone Address"
        path="/contact"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact', to: '/contact' },
        ]}
        jsonLd={contactSchemas}
      />

      <PageHero
        badge="Admissions & Enquiries"
        title="Contact the Department"
        subtitle="Reach out for B.Sc Computer Science (Cyber Security) admissions, laboratory visits, or academic enquiries."
      />

      {/* Contact Info Bar */}
      <section style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #D1CBD8', padding: '22px 0' }}>
        <div className="container">
          <div data-gsap="stagger" className="contact-top-strip">
            <div data-gsap-item style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <Phone size={18} color="#9333EA" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#55515D' }}>
                  Phone
                </div>
                <a href={SITE_INFO.phoneHref} style={{ fontWeight: 600, color: '#18151F', fontSize: '0.94rem' }}>
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div data-gsap-item style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <Mail size={18} color="#9333EA" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#55515D' }}>
                  Official Email
                </div>
                <a href={`mailto:${SITE_INFO.email}`} style={{ fontWeight: 600, color: '#18151F', fontSize: '0.94rem' }}>
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <div data-gsap-item style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <MapPin size={18} color="#9333EA" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#55515D' }}>
                  Campus Address
                </div>
                <a href="#map" style={{ fontWeight: 600, color: '#18151F', fontSize: '0.94rem' }}>
                  {SITE_INFO.collegeName}, Erode – 638009
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Map */}
      <section className="section-pad">
        <div className="container">
          <div className="contact-layout-grid">
            {/* Enquiry Form */}
            <div
              data-gsap="text"
              className="dept-panel"
              style={{
                padding: '28px',
              }}
            >
              <h2 data-gsap="heading" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', marginBottom: '6px' }}>
                Send an Enquiry
              </h2>
              <p style={{ fontSize: '0.92rem', marginBottom: '24px' }}>
                Complete the form below and our department office will respond within 24 hours on working days.
              </p>

              {submitted ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    borderRadius: '12px',
                    padding: '36px 24px',
                    textAlign: 'center',
                  }}
                >
                  <h3 style={{ color: '#15803D', marginBottom: '8px' }}>Enquiry Received</h3>
                  <p style={{ color: '#166534', marginBottom: '20px', fontSize: '0.94rem' }}>
                    Thank you for contacting the {SITE_INFO.departmentName}. We will get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INIT);
                      setErrors({});
                    }}
                    className="btn btn-primary"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-two-col" style={{ marginBottom: '18px' }}>
                    <div>
                      <label style={labelStyle} htmlFor="firstName">First Name *</label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        maxLength={80}
                        required
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="Enter first name"
                        aria-invalid={Boolean(errors.firstName)}
                        aria-describedby={errors.firstName ? 'err-firstName' : undefined}
                        style={{
                          ...inputBaseStyle,
                          borderColor: errors.firstName ? '#B91C1C' : '#D1CBD8',
                        }}
                      />
                      {errors.firstName && (
                        <p id="err-firstName" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: '5px 0 0' }}>
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="lastName">Last Name *</label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        maxLength={80}
                        required
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Enter last name"
                        aria-invalid={Boolean(errors.lastName)}
                        aria-describedby={errors.lastName ? 'err-lastName' : undefined}
                        style={{
                          ...inputBaseStyle,
                          borderColor: errors.lastName ? '#B91C1C' : '#D1CBD8',
                        }}
                      />
                      {errors.lastName && (
                        <p id="err-lastName" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: '5px 0 0' }}>
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-two-col" style={{ marginBottom: '18px' }}>
                    <div>
                      <label style={labelStyle} htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        maxLength={160}
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        style={{
                          ...inputBaseStyle,
                          borderColor: errors.email ? '#B91C1C' : '#D1CBD8',
                        }}
                      />
                      {errors.email && (
                        <p id="err-email" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: '5px 0 0' }}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        maxLength={20}
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        style={{
                          ...inputBaseStyle,
                          borderColor: errors.phone ? '#B91C1C' : '#D1CBD8',
                        }}
                      />
                      {errors.phone && (
                        <p id="err-phone" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: '5px 0 0' }}>
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div style={{ marginBottom: '18px' }}>
                    <label style={labelStyle} htmlFor="subject">Enquiry Type *</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'err-subject' : undefined}
                      style={{
                        ...inputBaseStyle,
                        borderColor: errors.subject ? '#B91C1C' : '#D1CBD8',
                        cursor: 'pointer',
                      }}
                    >
                      {ENQUIRY_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p id="err-subject" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: '5px 0 0' }}>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div style={{ marginBottom: '22px' }}>
                    <label style={labelStyle} htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your question regarding admissions, eligibility, curriculum, or lab visits..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      style={{
                        ...inputBaseStyle,
                        resize: 'vertical',
                        minHeight: '128px',
                        borderColor: errors.message ? '#B91C1C' : '#D1CBD8',
                      }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                      {errors.message ? (
                        <p id="err-message" style={{ color: '#B91C1C', fontSize: '0.8rem', margin: 0 }}>
                          {errors.message}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span style={{ fontSize: '0.76rem', color: '#55515D' }}>
                        {form.message.length}/2000
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ width: '100%', opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? 'Sending Message...' : 'Submit Enquiry'}
                  </button>
                </form>
              )}
            </div>

            {/* Right Sidebar: Map & Direct Channels */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div
                id="map"
                data-gsap="text"
                className="dept-panel"
                style={{
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '14px 18px',
                    backgroundColor: '#F8F7FA',
                    borderBottom: '1px solid #D1CBD8',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    color: '#18151F',
                  }}
                >
                  Campus Location — Erode, Tamil Nadu
                </div>
                <div style={{ height: '380px', backgroundColor: '#F8F7FA' }}>
                  <iframe
                    title="Erode Arts and Science College Campus Location Map"
                    src={SITE_INFO.mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '12px 16px',
                    backgroundColor: '#F8F7FA',
                    borderTop: '1px solid #D1CBD8',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: '#9333EA',
                  }}
                >
                  Open in Google Maps →
                </a>
              </div>

              <div data-gsap="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <a
                  data-gsap-item
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '10px 8px', fontSize: '0.82rem' }}
                >
                  WhatsApp
                </a>
                <a
                  data-gsap-item
                  href={SITE_INFO.phoneHref}
                  className="btn btn-secondary"
                  style={{ padding: '10px 8px', fontSize: '0.82rem' }}
                >
                  Call Office
                </a>
                <a
                  data-gsap-item
                  href={`mailto:${SITE_INFO.email}`}
                  className="btn btn-ghost-purple"
                  style={{ padding: '10px 8px', fontSize: '0.82rem' }}
                >
                  Email
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Admissions FAQ */}
      <section className="section-pad-alt">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="section-header centered">
            <div data-gsap="text" className="section-label">Admissions FAQ</div>
            <h2 data-gsap="heading">Common Questions from Applicants &amp; Parents</h2>
          </div>

          <div data-gsap="stagger" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {CONTACT_FAQS.map((faq, idx) => {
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
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      textAlign: 'left',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      color: isOpen ? '#6B21A8' : '#18151F',
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      color="#9333EA"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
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
                            padding: '12px 20px 18px',
                            borderTop: '1px solid #D1CBD8',
                            fontSize: '0.92rem',
                            color: '#55515D',
                            lineHeight: 1.7,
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
      </section>

      <style>{`
        .contact-top-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .contact-layout-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 28px;
          align-items: start;
        }
        .form-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 960px) {
          .contact-layout-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 680px) {
          .contact-top-strip,
          .form-two-col { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

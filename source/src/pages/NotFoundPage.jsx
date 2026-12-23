import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SEO/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404)"
        description="The requested page could not be found on the Erode Arts Cyber Security Department website."
        path="/404"
        noIndex={true}
      />
      <section
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '64px 24px',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div style={{ maxWidth: '480px' }}>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(4.5rem, 12vw, 7rem)',
              fontWeight: 700,
              color: '#9333EA',
              lineHeight: 1,
              marginBottom: '12px',
            }}
          >
            404
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', marginBottom: '12px' }}>
            Page Not Found
          </h1>
          <p style={{ marginBottom: '28px' }}>
            The page you requested does not exist or may have been moved. Use the links below to
            return to the department website.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Department
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

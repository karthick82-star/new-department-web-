export default function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/918667316956?text=Hello%20Department%20of%20Computer%20Science%20with%20Cyber%20Security"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '78px',
        right: '20px',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        boxShadow: '0 6px 18px rgba(24, 21, 31, 0.14)',
        textDecoration: 'none',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer',
        background: '#25D366',
        padding: '0',
      }}
      className="whatsapp-float-btn"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 10px 28px rgba(37, 211, 102, 0.6)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
      }}
      aria-label="Direct WhatsApp Message 8667316956"
      title="Direct WhatsApp Message (8667316956)"
    >
      {/* Official HD Squircle WhatsApp Logo SVG */}
      <svg
        width="48"
        height="48"
        viewBox="0 0 512 512"
        style={{ width: '100%', height: '100%', display: 'block', borderRadius: '13px' }}
      >
        <rect width="512" height="512" rx="120" ry="120" fill="#25D366" />
        <path
          fill="#FFFFFF"
          d="M256.1 102c-84.6 0-153.2 68.6-153.2 153.2 0 29.6 8.4 57.3 23 80.8l-24.5 89.5 92.1-24.1c22.8 12.5 48.9 19.5 76.6 19.5 84.6 0 153.2-68.6 153.2-153.2S340.7 102 256.1 102zm0 272.7c-25.2 0-48.7-7.2-68.5-19.8l-4.9-3.1-44.9 11.8 12-43.7-3.2-5.1c-14-22.1-21.4-47.7-21.4-74.1 0-70.5 57.3-127.8 127.8-127.8s127.8 57.3 127.8 127.8-57.4 127.8-127.8 127.8zm70.1-95.8c-3.8-1.9-22.7-11.2-26.2-12.5-3.5-1.3-6.1-1.9-8.7 1.9-2.6 3.8-9.9 12.5-12.2 15.1-2.2 2.6-4.5 2.9-8.3 1-3.8-1.9-16.2-6-30.8-19.1-11.4-10.2-19.1-22.8-21.4-26.6-2.2-3.8-.2-5.9 1.7-7.8 1.7-1.7 3.8-4.5 5.7-6.7 1.9-2.2 2.6-3.8 3.8-6.4 1.3-2.6.6-4.8-.3-6.7-1-1.9-8.7-20.8-11.9-28.5-3.1-7.5-6.3-6.4-8.7-6.5h-7.4c-2.6 0-6.7 1-10.2 4.8-3.5 3.8-13.4 13.1-13.4 32 0 18.9 13.7 37.1 15.6 39.7 1.9 2.6 27 41.3 65.4 57.9 9.1 3.9 16.3 6.3 21.8 8.1 9.2 2.9 17.5 2.5 24.1 1.5 7.4-1.1 22.7-9.3 25.9-18.3 3.2-9 3.2-16.7 2.2-18.3-1-1.6-3.5-2.5-7.3-4.4z"
        />
      </svg>
    </a>
  );
}

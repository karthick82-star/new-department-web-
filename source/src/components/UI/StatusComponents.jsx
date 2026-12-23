export function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '72px 24px',
        gap: '14px',
      }}
    >
      <div className="spinner" />
      <p style={{ color: '#55515D', fontSize: '0.88rem', margin: 0 }}>{message}</p>
    </div>
  );
}

export function ErrorMessage({ message = 'Something went wrong. Please try again.', onRetry }) {
  return (
    <div role="alert" style={{ textAlign: 'center', padding: '72px 24px' }}>
      <div
        style={{
          display: 'inline-block',
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#B91C1C',
          backgroundColor: '#FEF2F2',
          border: '1px solid #FECACA',
          borderRadius: '999px',
          padding: '4px 14px',
          marginBottom: '16px',
        }}
      >
        Error
      </div>
      <p style={{ color: '#55515D', marginBottom: '20px' }}>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-primary">
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No records found', description = 'There is nothing to display here yet.' }) {
  return (
    <div style={{ textAlign: 'center', padding: '72px 24px' }}>
      <div
        style={{
          width: '44px',
          height: '3px',
          backgroundColor: '#9333EA',
          borderRadius: '2px',
          margin: '0 auto 20px',
        }}
      />
      <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#18151F' }}>{title}</h3>
      <p style={{ color: '#55515D', fontSize: '0.92rem', margin: 0 }}>{description}</p>
    </div>
  );
}

// ============================================================
// WishWave.pk — LoadingSpinner Component
// ============================================================

export default function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 24, md: 40, lg: 60 }
  const px = sizes[size]

  return (
    <div className="spinner-wrapper" aria-label="Loading...">
      <svg
        width={px} height={px}
        viewBox="0 0 50 50"
        style={{ animation: 'spin 1s linear infinite' }}
      >
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <circle
          cx="25" cy="25" r="20"
          fill="none"
          stroke="url(#grad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="80 40"
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C4DFF" />
            <stop offset="100%" stopColor="#E040FB" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

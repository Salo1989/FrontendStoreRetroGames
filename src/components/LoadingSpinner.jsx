function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="text-center py-4" role="status" aria-live="polite">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <div className="mt-3 text-light">{label}</div>
    </div>
  )
}

export default LoadingSpinner

export function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`${sizes[size]} ${className}`}>
      <svg 
        className="animate-spin text-brand-600" 
        viewBox="0 0 24 24" 
        fill="none"
      >
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4"
        />
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
}

export function LoadingSkeleton({ className = '', variant = 'text' }) {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 w-3/4 rounded',
    avatar: 'w-12 h-12 rounded-full',
    card: 'h-48 rounded-2xl',
    button: 'h-12 w-32 rounded-2xl'
  };

  return (
    <div className={`skeleton ${variants[variant]} ${className}`} />
  );
}

export function LoadingCard({ className = '' }) {
  return (
    <div className={`glass-card rounded-[2rem] border border-white/70 p-6 animate-pulse ${className}`}>
      <div className="flex items-center gap-4 mb-4">
        <LoadingSkeleton variant="avatar" />
        <div className="flex-1 space-y-2">
          <LoadingSkeleton variant="title" />
          <LoadingSkeleton className="w-1/2" />
        </div>
      </div>
      <LoadingSkeleton className="mb-2" />
      <LoadingSkeleton className="mb-2" />
      <LoadingSkeleton className="w-2/3" />
    </div>
  );
}

export default function LoadingState({ 
  text = 'Loading...',
  fullScreen = false,
  className = '' 
}) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          <LoadingSpinner size="lg" />
          <p className="text-slate-600 font-medium">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center py-16 ${className}`}>
      <LoadingSpinner size="lg" />
      <p className="text-slate-600 font-medium mt-4">{text}</p>
    </div>
  );
}

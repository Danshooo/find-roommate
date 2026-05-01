export default function Badge({ 
  children, 
  variant = 'default', 
  size = 'md',
  icon: Icon,
  className = '' 
}) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    primary: 'bg-brand-100 text-brand-700',
    success: 'bg-success-100 text-success-700',
    warning: 'bg-warning-100 text-warning-700',
    error: 'bg-error-100 text-error-700',
    info: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    gradient: 'bg-gradient-to-r from-brand-500 to-brand-600 text-white'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base'
  };

  return (
    <span 
      className={`
        inline-flex items-center gap-1 
        font-medium 
        rounded-full 
        ${variants[variant]} 
        ${sizes[size]} 
        ${className}
      `}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />}
      {children}
    </span>
  );
}

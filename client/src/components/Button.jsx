export default function Button({ 
  children, 
  className = '', 
  variant = 'primary', 
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  ...props 
}) {
  const styles = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-600/20',
    secondary: 'bg-white text-brand-900 border border-slate-200 hover:bg-slate-50 shadow-slate-900/5',
    ghost: 'bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-none',
    danger: 'bg-error-500 text-white hover:bg-error-600 shadow-error-500/20',
    success: 'bg-success-500 text-white hover:bg-success-600 shadow-success-500/20',
    outline: 'bg-transparent text-brand-600 border-2 border-brand-600 hover:bg-brand-50 shadow-none'
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm rounded-xl',
    md: 'px-5 py-3 rounded-2xl',
    lg: 'px-7 py-4 text-lg rounded-2xl'
  };

  return (
    <button
      className={`
        font-bold 
        transition duration-200 
        hover:-translate-y-0.5 
        disabled:cursor-not-allowed 
        disabled:opacity-60 
        shadow-lg 
        inline-flex items-center justify-center gap-2
        ${styles[variant]} 
        ${sizes[size]} 
        ${className}
      `}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />}
    </button>
  );
}

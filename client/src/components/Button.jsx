export default function Button({ children, className = '', variant = 'primary', ...props }) {
  const styles = {
    primary: 'bg-brand-600 text-white hover:bg-brand-900 shadow-brand-600/20',
    secondary: 'bg-white text-brand-900 border border-slate-200 hover:bg-slate-50 shadow-slate-900/5',
    ghost: 'bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-none',
    danger: 'bg-rose-500 text-white hover:bg-rose-600 shadow-rose-500/20'
  };
  return (
    <button
      className={`rounded-2xl px-5 py-3 font-bold transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 shadow-lg ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

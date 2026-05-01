export default function Input({ label, className = '', ...props }) {
  return (
    <label className="block space-y-2">
      {label && <span className="text-sm font-bold text-slate-700">{label}</span>}
      <input className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100 ${className}`} {...props} />
    </label>
  );
}

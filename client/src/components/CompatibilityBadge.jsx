export default function CompatibilityBadge({ result }) {
  const color = result.total >= 85 ? 'bg-emerald-100 text-emerald-700' : result.total >= 70 ? 'bg-blue-100 text-blue-700' : result.total >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700';
  return <div className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-bold ${color}`}>{result.total}/100 · {result.label}</div>;
}

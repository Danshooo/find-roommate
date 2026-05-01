import Button from './Button.jsx';

export default function MatchModal({ open, roommate, result, explanation, onClose, onChat }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
    <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-rose-100 text-4xl">🎉</div>
      <h2 className="text-3xl font-black text-slate-900">It’s a match!</h2>
      <p className="mt-2 text-slate-600">You and {roommate?.name} have {result?.total}/100 compatibility.</p>
      <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">{explanation}</p>
      <div className="mt-6 flex gap-3 justify-center"><Button onClick={onChat}>Open Chat</Button><Button variant="secondary" onClick={onClose}>Continue Searching</Button></div>
    </div>
  </div>;
}

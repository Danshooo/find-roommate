import Card from './Card.jsx';
import Button from './Button.jsx';
import CompatibilityBadge from './CompatibilityBadge.jsx';

export default function RoommateCard({ roommate, result, explanation, onLike, onSkip, onDetails }) {
  return <Card className="max-w-xl mx-auto">
    <div className="flex items-start gap-5">
      <img src={roommate.avatar} alt={roommate.name} className="h-24 w-24 rounded-3xl object-cover" />
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-slate-900">{roommate.name}, {roommate.age}</h2>
        <p className="text-slate-500">{roommate.university}</p>
        <div className="mt-3"><CompatibilityBadge result={result} /></div>
      </div>
    </div>
    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
      <Info label="Budget" value={`${roommate.budgetMin}-${roommate.budgetMax} ₸`} />
      <Info label="Lifestyle" value={roommate.lifestyle} />
      <Info label="Sleep" value={roommate.sleepSchedule} />
      <Info label="Cleanliness" value={roommate.cleanliness} />
      <Info label="Smoking" value={roommate.smoking} />
      <Info label="Guests" value={roommate.guests} />
    </div>
    <div className="mt-4 flex flex-wrap gap-2">{roommate.interests.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{tag}</span>)}</div>
    <p className="mt-5 rounded-2xl bg-brand-50 p-4 text-sm text-slate-700">{explanation}</p>
    <div className="mt-5 grid gap-2 md:grid-cols-2">
      <div><h4 className="font-bold text-emerald-700">Strengths</h4><ul className="list-disc pl-5 text-sm text-slate-600">{result.strengths.slice(0,3).map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div><h4 className="font-bold text-amber-700">Possible risks</h4><ul className="list-disc pl-5 text-sm text-slate-600">{result.risks.slice(0,3).map((x) => <li key={x}>{x}</li>)}</ul></div>
    </div>
    <div className="mt-6 flex flex-wrap gap-3">
      <Button onClick={onLike}>Like</Button>
      <Button variant="secondary" onClick={onSkip}>Skip</Button>
      <Button variant="secondary" onClick={onDetails}>View Details</Button>
    </div>
  </Card>;
}

function Info({ label, value }) {
  return <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs font-semibold uppercase text-slate-400">{label}</p><p className="font-semibold capitalize text-slate-700">{value}</p></div>;
}

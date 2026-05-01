import { useParams } from 'react-router-dom';
import Card from '../components/Card.jsx';
import CompatibilityBadge from '../components/CompatibilityBadge.jsx';
import { mockRoommates } from '../data/mockRoommates.js';
import { useUserStore } from '../store/userStore.js';
import { calculateCompatibility, fallbackMatchExplanation } from '../utils/compatibility.js';

export default function RoommateDetail() {
  const { id } = useParams();
  const user = useUserStore((s) => s.user);
  const roommate = mockRoommates.find((r) => r.id === id) || mockRoommates[0];
  const result = calculateCompatibility(user, roommate);
  const questions = ['How often do you invite guests?', 'How should we split cleaning tasks?', 'What time do you usually sleep?', 'How should we split bills and deposit?', 'What are your rules about noise?'];
  return <main className="mx-auto max-w-5xl px-4 py-10"><Card><div className="flex flex-col gap-6 md:flex-row"><img src={roommate.avatar} className="h-40 w-40 rounded-3xl object-cover"/><div><h1 className="text-4xl font-black">{roommate.name}, {roommate.age}</h1><p className="mt-2 text-slate-500">{roommate.university}</p><div className="mt-4"><CompatibilityBadge result={result}/></div><p className="mt-5 text-slate-700">{roommate.bio}</p></div></div></Card>
    <div className="mt-6 grid gap-6 md:grid-cols-2"><Card><h2 className="text-xl font-bold">Preferences</h2><div className="mt-4 grid grid-cols-2 gap-3 text-sm">{Object.entries({Budget:`${roommate.budgetMin}-${roommate.budgetMax} ₸`,Area:roommate.preferredArea,Cleanliness:roommate.cleanliness,Sleep:roommate.sleepSchedule,Lifestyle:roommate.lifestyle,Smoking:roommate.smoking,Guests:roommate.guests}).map(([k,v])=><p key={k} className="rounded-2xl bg-slate-50 p-3"><b>{k}:</b> {v}</p>)}</div></Card><Card><h2 className="text-xl font-bold">AI recommendation</h2><p className="mt-4 rounded-2xl bg-brand-50 p-4 text-slate-700">{fallbackMatchExplanation(user, roommate, result)}</p></Card></div>
    <Card className="mt-6"><h2 className="text-xl font-bold">Suggested questions before moving together</h2><ul className="mt-4 list-disc pl-6 text-slate-700">{questions.map((q)=><li key={q}>{q}</li>)}</ul></Card>
  </main>;
}

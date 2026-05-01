import { Link } from 'react-router-dom';
import { Bot, Home, Map, User, Users } from 'lucide-react';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import CompatibilityBadge from '../components/CompatibilityBadge.jsx';
import { useUserStore } from '../store/userStore.js';
import { mockRoommates } from '../data/mockRoommates.js';
import { mockApartments } from '../data/mockApartments.js';
import { calculateCompatibility } from '../utils/compatibility.js';

export default function Dashboard() {
  const user = useUserStore((s) => s.user);
  const bestRoommate = mockRoommates.map((r) => ({ roommate: r, result: calculateCompatibility(user, r) })).sort((a,b)=>b.result.total-a.result.total)[0];
  const bestApartment = [...mockApartments].filter((a)=>a.area === user.preferredArea).sort((a,b)=>b.score-a.score)[0] || mockApartments[0];
  const actions = [[Users, 'Find Roommate', '/matching'], [Home, 'Analyze Apartment', '/apartments'], [Map, 'Open Map', '/map'], [Bot, 'Ask AI Assistant', '/assistant'], [User, 'My Profile', '/profile']];

  return <main className="mx-auto max-w-7xl px-4 py-10">
    <h1 className="text-4xl font-black text-slate-950">Welcome, {user.name}</h1>
    <p className="mt-2 text-slate-600">Your AI housing dashboard is ready for the live demo.</p>
    <div className="mt-8 grid gap-5 lg:grid-cols-3">
      <Card><h2 className="text-xl font-bold">Profile summary</h2><div className="mt-4 space-y-2 text-sm text-slate-600"><p><b>Area:</b> {user.preferredArea}</p><p><b>Budget:</b> {user.budgetMin}-{user.budgetMax} ₸</p><p><b>Lifestyle:</b> {user.lifestyle}</p><p><b>Sleep:</b> {user.sleepSchedule}</p></div></Card>
      <Card><h2 className="text-xl font-bold">Best roommate</h2><p className="mt-2 text-slate-600">{bestRoommate.roommate.name} from {bestRoommate.roommate.university}</p><div className="mt-4"><CompatibilityBadge result={bestRoommate.result}/></div><Link to="/matching"><Button className="mt-5">Review Match</Button></Link></Card>
      <Card><h2 className="text-xl font-bold">Best apartment</h2><p className="mt-2 text-slate-600">{bestApartment.title}</p><p className="mt-2 font-semibold">{bestApartment.price.toLocaleString()} ₸ · {bestApartment.rooms} rooms</p><Link to="/map"><Button className="mt-5">Open Map</Button></Link></Card>
    </div>
    <div className="mt-8 grid gap-4 md:grid-cols-5">{actions.map(([Icon,title,to]) => <Link key={title} to={to}><Card className="h-full hover:-translate-y-1 transition"><Icon className="text-brand-600"/><h3 className="mt-4 font-bold">{title}</h3></Card></Link>)}</div>
  </main>;
}

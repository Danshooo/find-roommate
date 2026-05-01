import { Link } from 'react-router-dom';
import { Bot, Home, Map, Users } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';

export default function Landing() {
  const features = [
    [Users, 'AI roommate matching', 'Scores candidates by budget, lifestyle, sleep schedule, cleanliness, smoking and shared interests.'],
    [Home, 'Apartment analysis', 'Checks price, rooms, red flags, suitability and estimated price per person.'],
    [Map, 'Map search', 'Shows demo apartments on OpenStreetMap with area filtering.'],
    [Bot, 'AI assistant', 'Guides students step by step instead of showing static cards only.']
  ];

  return <main className="mx-auto max-w-7xl px-4 py-16">
    <section className="grid items-center gap-10 md:grid-cols-2">
      <div>
        <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-600">Student housing AI demo</span>
        <h1 className="mt-6 text-5xl font-black leading-tight text-slate-950 md:text-6xl">Find the right roommate and apartment with AI.</h1>
        <p className="mt-5 text-lg text-slate-600">Find Roommate helps first-year students compare people, understand risks, analyze listings and make safer housing decisions.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/profile-setup"><Button>Get Started</Button></Link><Link to="/matching"><Button variant="secondary">Find Roommate</Button></Link></div>
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white shadow-xl">
        <h2 className="text-2xl font-bold">AI agent behavior</h2>
        <p className="mt-3 text-brand-50">The system reads your profile, scores compatibility, explains recommendations and gives next steps. This is more than a landing page.</p>
        <div className="mt-8 grid gap-3">{['Understand preferences', 'Compare roommates', 'Analyze apartments', 'Guide decisions'].map((x) => <div key={x} className="rounded-2xl bg-white/10 p-4 font-semibold">✓ {x}</div>)}</div>
      </div>
    </section>
    <section className="mt-20">
      <h2 className="text-3xl font-black text-slate-900">Why students need it</h2>
      <p className="mt-3 max-w-3xl text-slate-600">Freshmen often do not know how to choose a roommate, what questions to ask, or whether an apartment listing is risky. This demo turns that process into a guided AI workflow.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-4">{features.map(([Icon, title, text]) => <Card key={title}><Icon className="text-brand-600" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm text-slate-600">{text}</p></Card>)}</div>
    </section>
  </main>;
}

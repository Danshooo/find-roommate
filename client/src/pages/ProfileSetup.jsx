import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import { useUserStore } from '../store/userStore.js';

const interestsList = ['sports', 'gaming', 'studying', 'music', 'cooking', 'movies', 'gym', 'reading', 'tech', 'art'];

export default function ProfileSetup() {
  const { user, setUser } = useUserStore();
  const [form, setForm] = useState(user);
  const navigate = useNavigate();
  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleInterest = (interest) => update('interests', form.interests.includes(interest) ? form.interests.filter((x) => x !== interest) : [...form.interests, interest]);

  return <main className="mx-auto max-w-4xl px-4 py-10"><Card><h1 className="text-3xl font-black">Profile Setup</h1><p className="mt-2 text-slate-500">AI needs your preferences to calculate realistic compatibility.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <Input label="Name" value={form.name} onChange={(e)=>update('name', e.target.value)} />
      <Input label="Age" type="number" value={form.age} onChange={(e)=>update('age', Number(e.target.value))} />
      <Select label="Gender" value={form.gender} onChange={(v)=>update('gender', v)} options={['Male','Female','Other']} />
      <Input label="University / workplace" value={form.university} onChange={(e)=>update('university', e.target.value)} />
      <Input label="Monthly budget min" type="number" value={form.budgetMin} onChange={(e)=>update('budgetMin', Number(e.target.value))} />
      <Input label="Monthly budget max" type="number" value={form.budgetMax} onChange={(e)=>update('budgetMax', Number(e.target.value))} />
      <Input label="Preferred city" value={form.preferredCity} onChange={(e)=>update('preferredCity', e.target.value)} />
      <Input label="Preferred area" value={form.preferredArea} onChange={(e)=>update('preferredArea', e.target.value)} />
      <Select label="Cleanliness" value={form.cleanliness} onChange={(v)=>update('cleanliness', v)} options={['low','medium','high']} />
      <Select label="Sleep schedule" value={form.sleepSchedule} onChange={(v)=>update('sleepSchedule', v)} options={['early bird','night owl','flexible']} />
      <Select label="Lifestyle" value={form.lifestyle} onChange={(v)=>update('lifestyle', v)} options={['quiet','social','balanced']} />
      <Select label="Smoking" value={form.smoking} onChange={(v)=>update('smoking', v)} options={['smoker','non-smoker','okay with smoker']} />
      <Select label="Guests" value={form.guests} onChange={(v)=>update('guests', v)} options={['rarely','sometimes','often']} />
    </div>
    <div className="mt-6"><p className="mb-2 text-sm font-bold text-slate-700">Interests</p><div className="flex flex-wrap gap-2">{interestsList.map((i) => <button key={i} onClick={()=>toggleInterest(i)} className={`rounded-full px-4 py-2 text-sm font-semibold ${form.interests.includes(i) ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}`}>{i}</button>)}</div></div>
    <label className="mt-6 block"><span className="text-sm font-bold text-slate-700">Short bio</span><textarea className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-brand-500" value={form.bio} onChange={(e)=>update('bio', e.target.value)} /></label>
    <Button className="mt-6" onClick={() => { setUser(form); navigate('/dashboard'); }}>Save Profile</Button>
  </Card></main>;
}

function Select({ label, value, options, onChange }) {
  return <label className="block space-y-2"><span className="text-sm font-semibold text-slate-700">{label}</span><select value={value} onChange={(e)=>onChange(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 capitalize outline-none focus:border-brand-500">{options.map((o)=><option key={o}>{o}</option>)}</select></label>;
}

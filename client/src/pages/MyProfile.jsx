import { useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import { useUserStore } from '../store/userStore.js';

export default function MyProfile() {
  const { user, updateUser } = useUserStore();
  const [form, setForm] = useState(user);
  const change = (k,v)=>setForm({...form,[k]:v});
  return <main className="mx-auto max-w-4xl px-4 py-10"><Card><h1 className="text-4xl font-black">My Profile</h1><p className="mt-2 text-slate-600">Edit important matching preferences.</p><div className="mt-8 grid gap-4 md:grid-cols-2"><Input label="Budget min" type="number" value={form.budgetMin} onChange={(e)=>change('budgetMin', Number(e.target.value))}/><Input label="Budget max" type="number" value={form.budgetMax} onChange={(e)=>change('budgetMax', Number(e.target.value))}/><Input label="Preferred area" value={form.preferredArea} onChange={(e)=>change('preferredArea', e.target.value)}/><Input label="Lifestyle" value={form.lifestyle} onChange={(e)=>change('lifestyle', e.target.value)}/><Input label="Interests comma-separated" value={form.interests.join(', ')} onChange={(e)=>change('interests', e.target.value.split(',').map(x=>x.trim()).filter(Boolean))}/></div><label className="mt-5 block"><span className="text-sm font-bold">Bio</span><textarea className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 p-4" value={form.bio} onChange={(e)=>change('bio', e.target.value)} /></label><Button className="mt-6" onClick={()=>updateUser(form)}>Save changes</Button></Card></main>;
}

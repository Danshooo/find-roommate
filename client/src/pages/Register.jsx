import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';

export default function Register() {
  const navigate = useNavigate();
  return <main className="mx-auto max-w-md px-4 py-16"><Card><h1 className="text-3xl font-black">Register</h1><p className="mt-2 text-slate-500">Create a demo account, then set your roommate profile.</p><div className="mt-6 space-y-4"><Input label="Name" placeholder="Daniyar" /><Input label="Email" type="email" /><Input label="Password" type="password" /><Button className="w-full" onClick={() => navigate('/profile-setup')}>Create Account</Button></div><p className="mt-5 text-sm text-slate-500">Already registered? <Link className="font-bold text-brand-600" to="/login">Login</Link></p></Card></main>;
}

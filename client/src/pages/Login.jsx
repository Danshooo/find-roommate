import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import { useUserStore } from '../store/userStore.js';

export default function Login() {
  const navigate = useNavigate();
  const login = useUserStore((s) => s.login);
  return <main className="mx-auto max-w-md px-4 py-16"><Card><h1 className="text-3xl font-black">Login</h1><p className="mt-2 text-slate-500">Demo login for live presentation.</p><div className="mt-6 space-y-4"><Input label="Email" type="email" placeholder="student@example.com" /><Input label="Password" type="password" placeholder="••••••••" /><Button className="w-full" onClick={() => { login(); navigate('/dashboard'); }}>Login</Button></div><p className="mt-5 text-sm text-slate-500">No account? <Link className="font-bold text-brand-600" to="/register">Register</Link></p></Card></main>;
}

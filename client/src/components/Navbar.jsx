import { NavLink } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/matching', 'Match'],
  ['/apartments', 'Apartments'],
  ['/map', 'Map'],
  ['/assistant', 'AI Assistant'],
  ['/profile', 'Profile']
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 text-lg font-black text-white shadow-lg shadow-brand-600/20">FR</div>
          <div>
            <p className="text-lg font-black leading-5 text-brand-900">Find Roommate</p>
            <p className="hidden text-xs font-semibold text-slate-400 sm:block">AI roommate and apartment assistant</p>
          </div>
        </NavLink>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' : 'text-slate-600 hover:bg-slate-100 hover:text-brand-900'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

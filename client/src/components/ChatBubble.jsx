export default function ChatBubble({ role, children }) {
  const user = role === 'user';
  return (
    <div className={`flex ${user ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[82%] rounded-[1.4rem] px-5 py-3 text-sm font-medium leading-6 shadow-sm ${user ? 'bg-brand-600 text-white' : 'border border-slate-100 bg-white text-slate-700'}`}>
        {children}
      </div>
    </div>
  );
}

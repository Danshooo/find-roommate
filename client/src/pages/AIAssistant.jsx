import { useEffect, useMemo, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ChatBubble from '../components/ChatBubble.jsx';
import { api } from '../services/api.js';
import { mockRoommates } from '../data/mockRoommates.js';
import { mockApartments } from '../data/mockApartments.js';
import { useUserStore } from '../store/userStore.js';
import { calculateCompatibility } from '../utils/compatibility.js';

export default function AIAssistant() {
  const user = useUserStore((s) => s.user);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I can compare roommates, check apartment risks, explain match scores, and suggest questions before moving in.' }
  ]);
  const [input, setInput] = useState('Which roommate is best for me?');
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState({ checked: false, server: false, groq: false });

  const scoredRoommates = useMemo(() => {
    return mockRoommates
      .map((r) => ({ ...r, scoreResult: calculateCompatibility(user, r) }))
      .sort((a, b) => b.scoreResult.total - a.scoreResult.total);
  }, [user]);

  useEffect(() => {
    api.health()
      .then((data) => setApiStatus({ checked: true, server: true, groq: Boolean(data.groqConfigured), model: data.model }))
      .catch(() => setApiStatus({ checked: true, server: false, groq: false }));
  }, []);

  async function send(customPrompt) {
    const message = (customPrompt || input).trim();
    if (!message || loading) return;
    setMessages((m) => [...m, { role: 'user', content: message }]);
    setInput('');
    setLoading(true);

    try {
      const data = await api.chat({
        message,
        userProfile: user,
        roommates: scoredRoommates,
        apartments: mockApartments
      });
      setMessages((m) => [...m, { role: 'assistant', content: data.response, fallback: data.fallback }]);
    } catch {
      const best = scoredRoommates[0];
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          fallback: true,
          content: `The backend is not reachable, so I am using local demo logic. Best current match: ${best.name} with ${best.scoreResult.total}/100. Start by discussing budget, cleaning schedule, guests, sleep time, and smoking rules.`
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  const prompts = [
    'Compare Aigerim and Dias',
    'Is this apartment suspicious?',
    'Find me someone quiet with a similar budget',
    'Which apartment is best for two roommates?',
    'What questions should I ask before moving in?'
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-600">Groq-powered assistant</div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">AI Assistant</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Uses your profile, roommate scores, apartment data, and AI reasoning. If Groq is not configured, it falls back to local rule-based advice.
          </p>
        </div>
        <div className={`rounded-2xl px-4 py-3 text-sm font-bold ${apiStatus.server ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
          API: {apiStatus.server ? 'Connected' : 'Offline'} · Groq: {apiStatus.groq ? 'Ready' : 'Fallback mode'}
        </div>
      </div>

      <Card className="mt-8 p-4 sm:p-6">
        <div className="flex h-[620px] flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto rounded-[1.7rem] border border-slate-100 bg-slate-50/80 p-4">
            {messages.map((m, i) => (
              <div key={i}>
                <ChatBubble role={m.role}>{m.content}</ChatBubble>
                {m.fallback && <p className="mt-1 text-xs font-semibold text-amber-600">Fallback response: add GROQ_API_KEY in server/.env for real AI.</p>}
              </div>
            ))}
            {loading && <ChatBubble role="assistant">Thinking...</ChatBubble>}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {prompts.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:bg-brand-50 hover:text-brand-600"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-4 flex gap-3">
            <input
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
              value={input}
              placeholder="Ask about roommates, apartments, risks, budget, or moving questions..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
            />
            <Button onClick={() => send()} disabled={loading}>Send</Button>
          </div>
        </div>
      </Card>
    </main>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Bot, Send, Building2, Users, HelpCircle, DollarSign, MapPin, Sparkles, Wifi, WifiOff } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ChatBubble from '../components/ChatBubble.jsx';
import Badge from '../components/Badge.jsx';
import { LoadingSpinner } from '../components/LoadingState.jsx';
import { api } from '../services/api.js';
import { mockRoommates } from '../data/mockRoommates.js';
import { krishaSeedApartments } from '../data/krishaSeedApartments.js';
import { useUserStore } from '../store/userStore.js';
import { calculateCompatibility } from '../utils/compatibility.js';

const quickPrompts = [
  { 
    icon: Building2, 
    text: 'Find the best apartment for 2 students',
    category: 'apartments'
  },
  { 
    icon: DollarSign, 
    text: 'Which apartment is cheapest per person?',
    category: 'apartments'
  },
  { 
    icon: MapPin, 
    text: 'Which apartment is best near SDU?',
    category: 'apartments'
  },
  { 
    icon: Users, 
    text: 'Compare Aigerim and Dias as roommates',
    category: 'roommates'
  },
  { 
    icon: HelpCircle, 
    text: 'What questions should I ask before moving in?',
    category: 'advice'
  },
  { 
    icon: Sparkles, 
    text: 'Compare the top 3 apartments',
    category: 'apartments'
  }
];

export default function AIAssistant() {
  const user = useUserStore((s) => s.user);
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'Hi! I\'m your AI Apartment Tutor. I can help you:\n\n- Compare apartments and find the best value\n- Analyze roommate compatibility\n- Identify red flags in listings\n- Answer questions about renting in Kazakhstan\n\nWhat would you like to know?'
    }
  ]);
  const [input, setInput] = useState('');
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
        apartments: krishaSeedApartments
      });
      setMessages((m) => [...m, { role: 'assistant', content: data.response, fallback: data.fallback }]);
    } catch {
      const best = scoredRoommates[0];
      const bestApt = krishaSeedApartments.reduce((a, b) => a.score > b.score ? a : b);
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          fallback: true,
          content: `I'm currently in offline mode, but I can still help!\n\n**Quick summary:**\n- Best roommate match: ${best.name} (${best.scoreResult.total}/100)\n- Best apartment: ${bestApt.title} (${bestApt.score}/100, ${bestApt.price.toLocaleString()} ₸/month)\n\nTry browsing the Apartments or Matching pages for more details.`
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 mb-4">
              <Bot className="w-4 h-4 text-brand-600" />
              <span className="text-sm font-bold text-brand-600">AI Apartment Tutor</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
              Your Personal Housing Guide
            </h1>
            <p className="text-slate-600 max-w-xl">
              Get personalized advice on apartments, roommate compatibility, and everything you need to know about student housing.
            </p>
          </div>
          
          {/* API Status */}
          <div className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
            apiStatus.server 
              ? 'bg-success-50 text-success-700' 
              : 'bg-warning-50 text-warning-700'
          }`}>
            {apiStatus.server ? (
              <Wifi className="w-4 h-4" />
            ) : (
              <WifiOff className="w-4 h-4" />
            )}
            {apiStatus.server ? 'AI Connected' : 'Offline Mode'}
            {apiStatus.groq && (
              <Badge variant="success" size="sm">Groq</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Chat Card */}
      <Card variant="elevated" className="p-0 overflow-hidden">
        {/* Chat Messages */}
        <div className="h-[500px] overflow-y-auto p-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className="animate-fade-in">
                <ChatBubble role={m.role} fallback={m.fallback}>
                  {m.content}
                </ChatBubble>
              </div>
            ))}
            {loading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-brand-600" />
                </div>
                <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-sm">
                  <LoadingSpinner size="sm" />
                  <span className="text-sm text-slate-500">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Prompts */}
        <div className="border-t border-slate-100 bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Quick questions</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => {
              const Icon = prompt.icon;
              return (
                <button
                  key={prompt.text}
                  onClick={() => send(prompt.text)}
                  disabled={loading}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm border border-slate-200 transition hover:bg-brand-50 hover:text-brand-600 hover:border-brand-200 disabled:opacity-50"
                >
                  <Icon className="w-4 h-4" />
                  {prompt.text}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-slate-100 p-4 bg-white">
          <div className="flex gap-3">
            <input
              className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 font-medium outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:bg-white"
              value={input}
              placeholder="Ask about apartments, roommates, or moving tips..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              disabled={loading}
            />
            <Button 
              onClick={() => send()} 
              disabled={loading || !input.trim()}
              icon={Send}
            >
              Send
            </Button>
          </div>
        </div>
      </Card>

      {/* Help Cards */}
      <div className="grid gap-4 md:grid-cols-3 mt-8">
        <HelpCard 
          icon={Building2}
          title="Apartment Analysis"
          description="Ask me to compare apartments, find the best value, or identify red flags in listings."
        />
        <HelpCard 
          icon={Users}
          title="Roommate Matching"
          description="Get insights on roommate compatibility, compare candidates, and understand match scores."
        />
        <HelpCard 
          icon={HelpCircle}
          title="Moving Advice"
          description="Learn what questions to ask landlords, how to check contracts, and avoid common scams."
        />
      </div>
    </main>
  );
}

function HelpCard({ icon: Icon, title, description }) {
  return (
    <Card variant="subtle" className="p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
}

import { useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ChatBubble from '../components/ChatBubble.jsx';
import { mockRoommates } from '../data/mockRoommates.js';
import { useState } from 'react';

export default function MatchChat() {
  const { id } = useParams();
  const roommate = mockRoommates.find((r)=>r.id===id) || mockRoommates[0];
  const suggestion = `Hey ${roommate.name}! I saw we have a similar budget and some matching preferences. Want to discuss apartment options and house rules?`;
  const [messages, setMessages] = useState([{ role:'assistant', content:`You matched with ${roommate.name}. Try a friendly first message.` }, { role:'assistant', content:suggestion }]);
  const [input, setInput] = useState(suggestion);
  function send(){ if(!input.trim()) return; setMessages([...messages,{role:'user', content:input}]); setInput(''); }
  return <main className="mx-auto max-w-4xl px-4 py-10"><h1 className="text-4xl font-black">Chat with {roommate.name}</h1><Card className="mt-8"><div className="space-y-4 rounded-3xl bg-slate-50 p-4 min-h-[420px]">{messages.map((m,i)=><ChatBubble key={i} role={m.role}>{m.content}</ChatBubble>)}</div><div className="mt-4 flex gap-3"><input className="flex-1 rounded-2xl border border-slate-200 px-4 py-3" value={input} onChange={(e)=>setInput(e.target.value)} /><Button onClick={send}>Send</Button></div></Card></main>;
}

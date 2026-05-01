import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import RoommateCard from '../components/RoommateCard.jsx';
import MatchModal from '../components/MatchModal.jsx';
import Card from '../components/Card.jsx';
import { mockRoommates } from '../data/mockRoommates.js';
import { useUserStore } from '../store/userStore.js';
import { calculateCompatibility, fallbackMatchExplanation } from '../utils/compatibility.js';
import { api } from '../services/api.js';

export default function Matching() {
  const user = useUserStore((s) => s.user);
  const likeRoommate = useUserStore((s) => s.likeRoommate);
  const [index, setIndex] = useState(0);
  const [explanation, setExplanation] = useState('Calculating AI explanation...');
  const [modal, setModal] = useState(false);
  const navigate = useNavigate();
  const roommate = mockRoommates[index % mockRoommates.length];
  const result = useMemo(() => calculateCompatibility(user, roommate), [user, roommate]);

  useEffect(() => {
    let alive = true;
    setExplanation(fallbackMatchExplanation(user, roommate, result));
    api.matchExplanation({ currentUserProfile: user, roommateProfile: roommate, scoreResult: result })
      .then((data) => alive && setExplanation(data.explanation))
      .catch(() => alive && setExplanation(fallbackMatchExplanation(user, roommate, result)));
    return () => { alive = false; };
  }, [user, roommate, result]);

  function like() {
    likeRoommate(roommate.id);
    if (result.total >= 70) setModal(true); else setIndex((i) => i + 1);
  }

  const progress = ((index % mockRoommates.length) + 1) / mockRoommates.length * 100;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 mb-4">
          <Users className="w-4 h-4 text-brand-600" />
          <span className="text-sm font-bold text-brand-600">Smart Matching</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
          Find Your Perfect Roommate
        </h1>
        <p className="text-slate-600 max-w-lg mx-auto">
          AI-powered compatibility scoring based on budget, lifestyle, sleep schedule, and interests.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="max-w-xl mx-auto mb-8">
        <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
          <span>Viewing {(index % mockRoommates.length) + 1} of {mockRoommates.length}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Navigation Hints */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button 
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 transition"
          disabled={index === 0}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <div className="flex gap-1">
          {mockRoommates.slice(0, 5).map((_, i) => (
            <div 
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i === index % mockRoommates.length 
                  ? 'bg-brand-600 w-6' 
                  : 'bg-slate-200'
              }`}
            />
          ))}
          {mockRoommates.length > 5 && (
            <span className="text-xs text-slate-400 ml-1">+{mockRoommates.length - 5}</span>
          )}
        </div>
        <button 
          onClick={() => setIndex((i) => i + 1)}
          className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 transition"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Roommate Card */}
      <RoommateCard 
        roommate={roommate} 
        result={result} 
        explanation={explanation} 
        onLike={like} 
        onSkip={() => setIndex((i) => i + 1)} 
        onDetails={() => navigate(`/roommates/${roommate.id}`)} 
      />

      {/* Quick Stats */}
      <div className="max-w-xl mx-auto mt-8">
        <Card variant="subtle" className="p-4">
          <div className="flex items-center justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-brand-600">{mockRoommates.length}</p>
              <p className="text-xs text-slate-500">Available</p>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-success-600">{mockRoommates.filter((_, i) => i < index).length}</p>
              <p className="text-xs text-slate-500">Reviewed</p>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-warning-600">
                {Math.round(mockRoommates.reduce((acc, r) => acc + calculateCompatibility(user, r).total, 0) / mockRoommates.length)}
              </p>
              <p className="text-xs text-slate-500">Avg Match</p>
            </div>
          </div>
        </Card>
      </div>

      <MatchModal 
        open={modal} 
        roommate={roommate} 
        result={result} 
        explanation={explanation} 
        onClose={() => { setModal(false); setIndex((i) => i + 1); }} 
        onChat={() => navigate(`/chat/${roommate.id}`)} 
      />
    </main>
  );
}

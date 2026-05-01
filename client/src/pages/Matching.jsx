import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoommateCard from '../components/RoommateCard.jsx';
import MatchModal from '../components/MatchModal.jsx';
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

  return <main className="mx-auto max-w-5xl px-4 py-10">
    <div className="mb-8 text-center"><h1 className="text-4xl font-black">Smart Roommate Matching</h1><p className="mt-2 text-slate-600">Tinder-like interface, but with deterministic scoring + AI explanation.</p></div>
    <RoommateCard roommate={roommate} result={result} explanation={explanation} onLike={like} onSkip={() => setIndex((i)=>i+1)} onDetails={() => navigate(`/roommates/${roommate.id}`)} />
    <MatchModal open={modal} roommate={roommate} result={result} explanation={explanation} onClose={() => { setModal(false); setIndex((i)=>i+1); }} onChat={() => navigate(`/chat/${roommate.id}`)} />
  </main>;
}

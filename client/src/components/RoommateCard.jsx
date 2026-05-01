import { Heart, X, ChevronRight, Moon, Sun, Sparkles, DollarSign, Home, Users, Cigarette } from 'lucide-react';
import Card from './Card.jsx';
import Button from './Button.jsx';
import Badge from './Badge.jsx';

export default function RoommateCard({ roommate, result, explanation, onLike, onSkip, onDetails }) {
  return (
    <Card className="max-w-xl mx-auto animate-scale-in" variant="elevated">
      {/* Header with Avatar and Score */}
      <div className="flex items-start gap-5 mb-6">
        <div className="relative">
          <img 
            src={roommate.avatar} 
            alt={roommate.name} 
            className="h-24 w-24 rounded-3xl object-cover ring-4 ring-white shadow-lg" 
          />
          {/* Circular Score */}
          <div className="absolute -bottom-2 -right-2">
            <CircularScore score={result.total} />
          </div>
        </div>
        <div className="flex-1 pt-1">
          <h2 className="text-2xl font-bold text-slate-900">{roommate.name}, {roommate.age}</h2>
          <p className="text-slate-500">{roommate.university}</p>
          <p className="text-slate-400 text-sm mt-1">{roommate.preferredArea}</p>
          <div className="mt-3">
            <ScoreLabel result={result} />
          </div>
        </div>
      </div>

      {/* Key Traits Grid */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <TraitCard 
          icon={DollarSign} 
          label="Budget" 
          value={`${Math.round(roommate.budgetMin/1000)}-${Math.round(roommate.budgetMax/1000)}k`}
          color="brand"
        />
        <TraitCard 
          icon={roommate.sleepSchedule === 'early bird' ? Sun : Moon} 
          label="Sleep" 
          value={roommate.sleepSchedule === 'early bird' ? 'Early Bird' : roommate.sleepSchedule === 'night owl' ? 'Night Owl' : 'Flexible'}
          color={roommate.sleepSchedule === 'early bird' ? 'warning' : 'purple'}
        />
        <TraitCard 
          icon={Sparkles} 
          label="Cleanliness" 
          value={roommate.cleanliness}
          color={roommate.cleanliness === 'high' ? 'success' : roommate.cleanliness === 'medium' ? 'warning' : 'error'}
        />
      </div>

      {/* Additional Info */}
      <div className="flex flex-wrap gap-2 mb-5">
        <Badge variant={roommate.lifestyle === 'quiet' ? 'primary' : 'default'} icon={Home}>
          {roommate.lifestyle}
        </Badge>
        <Badge variant={roommate.smoking === 'non-smoker' ? 'success' : roommate.smoking === 'smoker' ? 'error' : 'warning'} icon={Cigarette}>
          {roommate.smoking}
        </Badge>
        <Badge variant="default" icon={Users}>
          Guests: {roommate.guests}
        </Badge>
      </div>

      {/* Interests */}
      <div className="flex flex-wrap gap-2 mb-5">
        {roommate.interests.map((tag) => (
          <span 
            key={tag} 
            className="rounded-full bg-gradient-to-r from-slate-50 to-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 border border-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* AI Explanation */}
      <div className="rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100/50 p-4 mb-5 border border-brand-100">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">AI Analysis</span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{explanation}</p>
      </div>

      {/* Strengths & Risks */}
      <div className="grid gap-4 md:grid-cols-2 mb-6">
        <div className="rounded-xl bg-success-50 p-4 border border-success-100">
          <h4 className="font-bold text-success-700 mb-2 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-success-500 text-white flex items-center justify-center text-xs">+</span>
            Strengths
          </h4>
          <ul className="space-y-1">
            {result.strengths.slice(0, 3).map((x) => (
              <li key={x} className="text-sm text-success-800 flex items-start gap-2">
                <span className="text-success-500 mt-1">&#8226;</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-warning-50 p-4 border border-warning-100">
          <h4 className="font-bold text-warning-700 mb-2 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-warning-500 text-white flex items-center justify-center text-xs">!</span>
            Consider
          </h4>
          <ul className="space-y-1">
            {result.risks.slice(0, 3).map((x) => (
              <li key={x} className="text-sm text-warning-800 flex items-start gap-2">
                <span className="text-warning-500 mt-1">&#8226;</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button 
          onClick={onSkip} 
          variant="ghost" 
          size="lg"
          className="flex-1 group"
        >
          <X className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform text-slate-500" />
          Skip
        </Button>
        <Button 
          onClick={onLike} 
          variant="success" 
          size="lg"
          className="flex-1 group"
        >
          <Heart className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
          Like
        </Button>
        <Button 
          onClick={onDetails} 
          variant="secondary" 
          size="lg"
          className="group"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </Card>
  );
}

function CircularScore({ score }) {
  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = score >= 85 ? '#10b981' : score >= 70 ? '#2589ff' : score >= 50 ? '#f59e0b' : '#ef4444';
  
  return (
    <div className="relative w-12 h-12">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="white" stroke="#e2e8f0" strokeWidth="4" />
        <circle 
          cx="24" 
          cy="24" 
          r="20" 
          fill="none" 
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700">
        {score}
      </span>
    </div>
  );
}

function ScoreLabel({ result }) {
  const colors = {
    high: 'bg-success-100 text-success-700 border-success-200',
    good: 'bg-brand-100 text-brand-700 border-brand-200',
    medium: 'bg-warning-100 text-warning-700 border-warning-200',
    low: 'bg-error-100 text-error-700 border-error-200'
  };
  const level = result.total >= 85 ? 'high' : result.total >= 70 ? 'good' : result.total >= 50 ? 'medium' : 'low';
  
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold border ${colors[level]}`}>
      {result.label}
    </span>
  );
}

function TraitCard({ icon: Icon, label, value, color }) {
  const colors = {
    brand: 'bg-brand-50 text-brand-600 border-brand-100',
    success: 'bg-success-50 text-success-600 border-success-100',
    warning: 'bg-warning-50 text-warning-600 border-warning-100',
    error: 'bg-error-50 text-error-600 border-error-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100'
  };

  return (
    <div className={`rounded-xl p-3 border ${colors[color]} text-center`}>
      <Icon className="w-5 h-5 mx-auto mb-1" />
      <p className="text-[10px] font-semibold uppercase tracking-wide opacity-70">{label}</p>
      <p className="font-bold text-sm capitalize">{value}</p>
    </div>
  );
}

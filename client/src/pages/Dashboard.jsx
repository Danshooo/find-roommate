import { Link } from 'react-router-dom';
import { Bot, Building2, ChevronRight, Home, Map, Sparkles, User, Users, CheckCircle, Circle, DollarSign, Moon, Sun } from 'lucide-react';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import Badge from '../components/Badge.jsx';
import { useUserStore } from '../store/userStore.js';
import { mockRoommates } from '../data/mockRoommates.js';
import { krishaSeedApartments } from '../data/krishaSeedApartments.js';
import { calculateCompatibility } from '../utils/compatibility.js';

export default function Dashboard() {
  const user = useUserStore((s) => s.user);
  
  // Calculate best matches
  const rankedRoommates = mockRoommates
    .map((r) => ({ roommate: r, result: calculateCompatibility(user, r) }))
    .sort((a, b) => b.result.total - a.result.total);
  
  const bestRoommate = rankedRoommates[0];
  
  const rankedApartments = [...krishaSeedApartments]
    .filter((a) => a.area === user.preferredArea || !user.preferredArea)
    .sort((a, b) => b.score - a.score);
  
  const bestApartment = rankedApartments[0] || krishaSeedApartments[0];

  // Getting started checklist
  const checklist = [
    { id: 'profile', label: 'Complete your profile', done: Boolean(user.name && user.budgetMax), link: '/profile' },
    { id: 'roommates', label: 'Review roommate matches', done: false, link: '/matching' },
    { id: 'apartments', label: 'Browse apartments', done: false, link: '/apartments' },
    { id: 'ai', label: 'Ask AI for recommendations', done: false, link: '/ai' }
  ];

  const quickActions = [
    { icon: Users, title: 'Find Roommate', description: 'Match with compatible students', to: '/matching', color: 'from-brand-500 to-brand-600' },
    { icon: Building2, title: 'Browse Apartments', description: 'Search and compare listings', to: '/apartments', color: 'from-success-500 to-success-600' },
    { icon: Bot, title: 'AI Tutor', description: 'Get personalized advice', to: '/ai', color: 'from-warning-500 to-warning-600' },
    { icon: Map, title: 'Map View', description: 'Explore locations', to: '/map', color: 'from-purple-500 to-purple-600' }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      {/* Welcome Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900">
              Welcome back, {user.name || 'Student'}
            </h1>
            <p className="mt-2 text-slate-600">
              Your AI-powered housing dashboard. Find roommates, compare apartments, and get personalized advice.
            </p>
          </div>
          <Link to="/profile">
            <Button variant="secondary" icon={User} size="sm">
              Edit Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {quickActions.map(({ icon: Icon, title, description, to, color }) => (
          <Link key={title} to={to}>
            <Card hover glow className="h-full group">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
              <p className="text-sm text-slate-500">{description}</p>
              <ChevronRight className="w-5 h-5 text-slate-300 absolute top-6 right-6 group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Summary */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">Your Profile</h2>
              <Link to="/profile-setup" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                Edit
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ProfileStat 
                icon={Home} 
                label="Preferred Area" 
                value={user.preferredArea || 'Not set'}
              />
              <ProfileStat 
                icon={DollarSign} 
                label="Budget Range" 
                value={user.budgetMax ? `${(user.budgetMin/1000).toFixed(0)}-${(user.budgetMax/1000).toFixed(0)}k ₸` : 'Not set'}
              />
              <ProfileStat 
                icon={user.sleepSchedule === 'early bird' ? Sun : Moon} 
                label="Sleep Schedule" 
                value={user.sleepSchedule || 'Not set'}
              />
              <ProfileStat 
                icon={Sparkles} 
                label="Lifestyle" 
                value={user.lifestyle || 'Not set'}
              />
            </div>
          </Card>

          {/* Best Roommate Match */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">Top Roommate Match</h2>
              <Link to="/matching" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                View all
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <img 
                src={bestRoommate.roommate.avatar} 
                alt={bestRoommate.roommate.name}
                className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white shadow-lg"
              />
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">{bestRoommate.roommate.name}, {bestRoommate.roommate.age}</h3>
                <p className="text-sm text-slate-500">{bestRoommate.roommate.university}</p>
                <div className="flex items-center gap-2 mt-2">
                  <ScoreBadge score={bestRoommate.result.total} />
                  <span className="text-sm text-slate-600">{bestRoommate.result.label}</span>
                </div>
              </div>
              <Link to="/matching">
                <Button size="sm" icon={ChevronRight} iconPosition="right">
                  Review
                </Button>
              </Link>
            </div>
            {bestRoommate.result.strengths.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {bestRoommate.result.strengths.slice(0, 3).map((strength) => (
                  <Badge key={strength} variant="success" size="sm">
                    {strength}
                  </Badge>
                ))}
              </div>
            )}
          </Card>

          {/* Best Apartment */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">Recommended Apartment</h2>
              <Link to="/apartments" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                Browse all
              </Link>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 truncate">{bestApartment.title}</h3>
                <p className="text-sm text-slate-500">{bestApartment.address}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="font-bold text-brand-600">{bestApartment.price.toLocaleString()} ₸</span>
                  <span className="text-sm text-slate-400">{bestApartment.rooms} rooms</span>
                  <ScoreBadge score={bestApartment.score} />
                </div>
              </div>
              <Link to="/apartments">
                <Button size="sm" variant="secondary" icon={ChevronRight} iconPosition="right">
                  View
                </Button>
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant={bestApartment.riskLevel === 'low' ? 'success' : 'warning'} size="sm">
                {bestApartment.riskLevel} risk
              </Badge>
              <Badge variant="primary" size="sm">
                {bestApartment.bestFor}
              </Badge>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Getting Started */}
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Getting Started</h2>
            <div className="space-y-3">
              {checklist.map((item) => (
                <Link 
                  key={item.id} 
                  to={item.link}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition group"
                >
                  {item.done ? (
                    <CheckCircle className="w-5 h-5 text-success-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 group-hover:text-brand-500" />
                  )}
                  <span className={`flex-1 text-sm font-medium ${item.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500" />
                </Link>
              ))}
            </div>
          </Card>

          {/* Stats Overview */}
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <StatRow 
                label="Available Roommates" 
                value={mockRoommates.length} 
                subtext={`${rankedRoommates.filter(r => r.result.total >= 70).length} high matches`}
              />
              <StatRow 
                label="Available Apartments" 
                value={krishaSeedApartments.length} 
                subtext={`${rankedApartments.length} in your area`}
              />
              <StatRow 
                label="Avg Match Score" 
                value={Math.round(rankedRoommates.reduce((acc, r) => acc + r.result.total, 0) / rankedRoommates.length)}
                subtext="compatibility"
              />
            </div>
          </Card>

          {/* AI Assistant CTA */}
          <Card className="bg-gradient-to-br from-brand-600 to-brand-700 border-brand-500 text-white">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold mb-1">Need Help?</h3>
                <p className="text-brand-100 text-sm mb-4">
                  Ask our AI Tutor for personalized recommendations.
                </p>
                <Link to="/ai">
                  <Button variant="secondary" size="sm" icon={ChevronRight} iconPosition="right">
                    Ask AI
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}

function ProfileStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <Icon className="w-5 h-5 text-brand-600 mb-2" />
      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{label}</p>
      <p className="font-bold text-slate-900 capitalize">{value}</p>
    </div>
  );
}

function ScoreBadge({ score }) {
  const color = score >= 85 
    ? 'bg-success-100 text-success-700' 
    : score >= 70 
      ? 'bg-brand-100 text-brand-700' 
      : score >= 50 
        ? 'bg-warning-100 text-warning-700'
        : 'bg-error-100 text-error-700';
  
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${color}`}>
      {score}/100
    </span>
  );
}

function StatRow({ label, value, subtext }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-600">{label}</p>
        <p className="text-xs text-slate-400">{subtext}</p>
      </div>
      <span className="text-2xl font-black text-brand-600">{value}</span>
    </div>
  );
}

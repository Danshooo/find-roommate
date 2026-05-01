import { Link } from 'react-router-dom';
import { Bot, Building2, ChevronRight, Home, Sparkles, UserCheck, Users } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';

export default function Landing() {
  const features = [
    {
      icon: Users,
      title: 'Smart Roommate Matching',
      description: 'AI scores candidates by budget, lifestyle, sleep schedule, cleanliness, smoking habits and shared interests.',
      color: 'from-brand-500 to-brand-600'
    },
    {
      icon: Building2,
      title: 'Apartment Search',
      description: 'Browse apartments with smart filters, compare options side-by-side, and find the best value for students.',
      color: 'from-success-500 to-success-600'
    },
    {
      icon: Bot,
      title: 'AI Apartment Tutor',
      description: 'Get personalized guidance on apartment selection with pros, cons, budget analysis, and recommendations.',
      color: 'from-warning-500 to-warning-600'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Tell us about your budget, lifestyle preferences, sleep schedule, and what matters most to you in a roommate.'
    },
    {
      number: '02',
      title: 'Match with Roommates',
      description: 'Our AI analyzes compatibility and shows you the best matches with detailed scores and explanations.'
    },
    {
      number: '03',
      title: 'Find Your Apartment',
      description: 'Browse listings, compare options with AI assistance, and make informed decisions together.'
    }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 md:py-20">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span className="text-sm font-bold text-brand-600">AI-Powered Student Housing</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-950 mb-6 animate-slide-up">
          Find Your Perfect
          <span className="block gradient-text">Roommate & Apartment</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 animate-slide-up">
          The smart way for students to find compatible roommates, discover safe apartments, and make confident housing decisions with AI guidance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
          <Link to="/matching">
            <Button size="lg" icon={Users}>
              Find Roommate
            </Button>
          </Link>
          <Link to="/apartments">
            <Button size="lg" variant="secondary" icon={Home}>
              Browse Apartments
            </Button>
          </Link>
          <Link to="/ai">
            <Button size="lg" variant="outline" icon={Bot}>
              Ask AI Tutor
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Everything You Need
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From finding the right roommate to analyzing apartment listings, our AI-powered platform guides you every step of the way.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description, color }) => (
            <Card key={title} hover glow className="group">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
              <p className="text-slate-600 leading-relaxed">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Get started in minutes with our simple three-step process.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map(({ number, title, description }, index) => (
            <div key={number} className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-lg">
                  {number}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-gradient-to-r from-brand-200 to-transparent" />
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/profile-setup">
            <Button size="lg" icon={ChevronRight} iconPosition="right">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* AI Agent Card */}
      <section className="mb-20">
        <Card className="bg-gradient-to-br from-brand-600 to-brand-800 border-brand-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 mb-4">
                <UserCheck className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                More Than Just Listings
              </h2>
              <p className="text-brand-100 leading-relaxed mb-6">
                Our AI agent reads your profile, scores compatibility, explains recommendations, and gives personalized next steps. This is an intelligent housing assistant, not just a search tool.
              </p>
              <Link to="/ai">
                <Button variant="secondary" icon={Bot}>
                  Try AI Tutor
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {['Understand your preferences', 'Compare roommates', 'Analyze apartments', 'Guide your decisions'].map((item) => (
                <div key={item} className="rounded-xl bg-white/10 backdrop-blur-sm p-4 border border-white/10">
                  <span className="text-brand-200 text-2xl mb-2 block">&#10003;</span>
                  <span className="font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}

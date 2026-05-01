import { ExternalLink, MapPin, Maximize, DoorOpen, Scale, Check } from 'lucide-react';
import Card from './Card.jsx';
import Badge from './Badge.jsx';

export default function ApartmentCard({ 
  apartment, 
  onClick, 
  smartBadges = [], 
  isComparing = false,
  onToggleCompare,
  canCompare = true
}) {
  const perPerson = Math.round(apartment.price / Math.max(apartment.rooms, 1));

  const scoreColor = apartment.score >= 85 
    ? 'from-success-500 to-success-600' 
    : apartment.score >= 70 
      ? 'from-brand-500 to-brand-600' 
      : apartment.score >= 50 
        ? 'from-warning-500 to-warning-600'
        : 'from-error-500 to-error-600';

  return (
    <Card 
      hover 
      glow 
      className={`relative group transition-all ${isComparing ? 'ring-2 ring-brand-500 ring-offset-2' : ''}`}
      onClick={onClick}
    >
      {/* Score Badge */}
      <div className={`absolute -top-3 -right-3 w-14 h-14 rounded-2xl bg-gradient-to-br ${scoreColor} flex items-center justify-center shadow-lg`}>
        <span className="text-white font-black text-lg">{apartment.score}</span>
      </div>

      {/* Header */}
      <div className="pr-12 mb-4">
        <div className="flex items-start gap-2 flex-wrap mb-2">
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{apartment.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-sm">
          <MapPin className="w-3.5 h-3.5" />
          <span>{apartment.address}</span>
        </div>
      </div>

      {/* Smart Badges */}
      {smartBadges.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {smartBadges.map((badge, i) => (
            <Badge key={i} variant={badge.variant} size="sm" icon={badge.icon}>
              {badge.label}
            </Badge>
          ))}
        </div>
      )}

      {/* Key Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <StatBox 
          icon={<span className="text-lg font-black text-brand-600">₸</span>}
          value={`${(apartment.price / 1000).toFixed(0)}k`}
          label="per month"
        />
        <StatBox 
          icon={<DoorOpen className="w-5 h-5 text-brand-600" />}
          value={apartment.rooms}
          label={apartment.rooms === 1 ? 'room' : 'rooms'}
        />
        <StatBox 
          icon={<Maximize className="w-5 h-5 text-brand-600" />}
          value={apartment.sizeM2 || '—'}
          label="m²"
        />
      </div>

      {/* Per Person Price */}
      <div className="rounded-xl bg-gradient-to-r from-brand-50 to-brand-100/50 p-3 mb-4 border border-brand-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-brand-700 font-medium">Per person</span>
          <span className="text-lg font-black text-brand-700">{perPerson.toLocaleString()} ₸</span>
        </div>
      </div>

      {/* Description Preview */}
      <p className="text-sm text-slate-600 line-clamp-2 mb-4">{apartment.description}</p>

      {/* Risk & Best For */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge 
          variant={apartment.riskLevel === 'low' ? 'success' : apartment.riskLevel === 'medium' ? 'warning' : 'error'}
          size="sm"
        >
          {apartment.riskLevel} risk
        </Badge>
        <Badge variant="default" size="sm">
          {apartment.bestFor}
        </Badge>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
        {onToggleCompare && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare();
            }}
            disabled={!canCompare && !isComparing}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition ${
              isComparing 
                ? 'bg-brand-600 text-white' 
                : canCompare 
                  ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
                  : 'bg-slate-50 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isComparing ? (
              <>
                <Check className="w-4 h-4" />
                Comparing
              </>
            ) : (
              <>
                <Scale className="w-4 h-4" />
                Compare
              </>
            )}
          </button>
        )}

        {apartment.sourceUrl && (
          <a
            href={apartment.sourceUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition"
          >
            <ExternalLink className="w-4 h-4" />
            Krisha
          </a>
        )}
      </div>
    </Card>
  );
}

function StatBox({ icon, value, label }) {
  return (
    <div className="text-center p-2 rounded-xl bg-slate-50">
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="font-black text-slate-900">{value}</p>
      <p className="text-[10px] text-slate-500 uppercase tracking-wide">{label}</p>
    </div>
  );
}

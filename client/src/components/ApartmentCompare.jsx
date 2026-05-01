import { X, ExternalLink, Check, AlertTriangle, MapPin, DoorOpen, Maximize, DollarSign } from 'lucide-react';
import Button from './Button.jsx';
import Badge from './Badge.jsx';

export default function ApartmentCompare({ apartments, onClose, onRemove }) {
  const bestScore = Math.max(...apartments.map(a => a.score));
  const lowestPrice = Math.min(...apartments.map(a => a.price));
  const bestPerPerson = Math.min(...apartments.map(a => a.price / a.rooms));
  const largestSize = Math.max(...apartments.map(a => a.sizeM2 || 0));

  const isBest = (apartment, key) => {
    switch (key) {
      case 'score':
        return apartment.score === bestScore;
      case 'price':
        return apartment.price === lowestPrice;
      case 'perPerson':
        return (apartment.price / apartment.rooms) === bestPerPerson;
      case 'size':
        return (apartment.sizeM2 || 0) === largestSize && largestSize > 0;
      default:
        return false;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Compare Apartments</h2>
            <p className="text-slate-500 text-sm mt-1">Side-by-side comparison of {apartments.length} apartments</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 transition"
          >
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto p-6">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-3 text-sm font-bold text-slate-500 uppercase tracking-wide w-32">Feature</th>
                {apartments.map(apt => (
                  <th key={apt.id} className="text-left p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{apt.title}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {apt.district}
                        </p>
                      </div>
                      <button 
                        onClick={() => onRemove(apt.id)}
                        className="p-1 rounded hover:bg-slate-100"
                      >
                        <X className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <CompareRow 
                label="Score" 
                apartments={apartments} 
                render={(apt) => (
                  <ScoreCell score={apt.score} isBest={isBest(apt, 'score')} />
                )}
              />
              <CompareRow 
                label="Price" 
                apartments={apartments} 
                render={(apt) => (
                  <ValueCell 
                    value={`${apt.price.toLocaleString()} ₸`} 
                    isBest={isBest(apt, 'price')} 
                  />
                )}
              />
              <CompareRow 
                label="Per Person" 
                apartments={apartments} 
                render={(apt) => (
                  <ValueCell 
                    value={`${Math.round(apt.price / apt.rooms).toLocaleString()} ₸`} 
                    isBest={isBest(apt, 'perPerson')} 
                  />
                )}
              />
              <CompareRow 
                label="Rooms" 
                apartments={apartments} 
                render={(apt) => (
                  <span className="font-semibold text-slate-700">{apt.rooms}</span>
                )}
              />
              <CompareRow 
                label="Size" 
                apartments={apartments} 
                render={(apt) => (
                  <ValueCell 
                    value={apt.sizeM2 ? `${apt.sizeM2} m²` : 'N/A'} 
                    isBest={isBest(apt, 'size')} 
                  />
                )}
              />
              <CompareRow 
                label="Floor" 
                apartments={apartments} 
                render={(apt) => (
                  <span className="font-semibold text-slate-700">{apt.floor || 'N/A'}</span>
                )}
              />
              <CompareRow 
                label="Risk" 
                apartments={apartments} 
                render={(apt) => (
                  <Badge 
                    variant={apt.riskLevel === 'low' ? 'success' : apt.riskLevel === 'medium' ? 'warning' : 'error'}
                    size="sm"
                  >
                    {apt.riskLevel}
                  </Badge>
                )}
              />
              <CompareRow 
                label="Best For" 
                apartments={apartments} 
                render={(apt) => (
                  <span className="text-sm text-slate-600">{apt.bestFor}</span>
                )}
              />
              <CompareRow 
                label="Deposit" 
                apartments={apartments} 
                render={(apt) => (
                  <span className="font-semibold text-slate-700">
                    {apt.deposit ? `${apt.deposit.toLocaleString()} ₸` : 'Not specified'}
                  </span>
                )}
              />
              <CompareRow 
                label="Furnished" 
                apartments={apartments} 
                render={(apt) => (
                  <span className="text-sm text-slate-600">{apt.furnished || 'Not specified'}</span>
                )}
              />
              <CompareRow 
                label="Pros" 
                apartments={apartments} 
                render={(apt) => (
                  <ul className="space-y-1">
                    {apt.pros.slice(0, 3).map((pro, i) => (
                      <li key={i} className="text-xs text-success-700 flex items-start gap-1">
                        <Check className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                )}
              />
              <CompareRow 
                label="Cons" 
                apartments={apartments} 
                render={(apt) => (
                  <ul className="space-y-1">
                    {apt.cons.slice(0, 3).map((con, i) => (
                      <li key={i} className="text-xs text-warning-700 flex items-start gap-1">
                        <AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                )}
              />
              <CompareRow 
                label="Link" 
                apartments={apartments} 
                render={(apt) => (
                  apt.sourceUrl ? (
                    <a
                      href={apt.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on Krisha
                    </a>
                  ) : (
                    <span className="text-slate-400 text-sm">No link</span>
                  )
                )}
              />
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Best overall: <span className="font-bold text-slate-900">{apartments.find(a => a.score === bestScore)?.title}</span>
            </p>
            <Button variant="secondary" onClick={onClose}>
              Close Comparison
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompareRow({ label, apartments, render }) {
  return (
    <tr className="border-t border-slate-100">
      <td className="p-3 text-sm font-bold text-slate-500">{label}</td>
      {apartments.map(apt => (
        <td key={apt.id} className="p-3">
          {render(apt)}
        </td>
      ))}
    </tr>
  );
}

function ScoreCell({ score, isBest }) {
  const color = score >= 85 
    ? 'from-success-500 to-success-600' 
    : score >= 70 
      ? 'from-brand-500 to-brand-600' 
      : 'from-warning-500 to-warning-600';

  return (
    <div className="flex items-center gap-2">
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
        <span className="text-white font-black text-sm">{score}</span>
      </div>
      {isBest && <Badge variant="success" size="sm">Best</Badge>}
    </div>
  );
}

function ValueCell({ value, isBest }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`font-semibold ${isBest ? 'text-success-700' : 'text-slate-700'}`}>{value}</span>
      {isBest && <Badge variant="success" size="sm">Best</Badge>}
    </div>
  );
}

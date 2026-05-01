import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Filter, SlidersHorizontal, X, ChevronDown, Scale, Sparkles, MapPin, GraduationCap, DollarSign } from 'lucide-react';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import Badge from '../components/Badge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ApartmentCard from '../components/ApartmentCard.jsx';
import ApartmentCompare from '../components/ApartmentCompare.jsx';
import { krishaSeedApartments } from '../data/krishaSeedApartments.js';

const areas = ['All', 'Kaskelen', 'Almaty'];
const districts = ['All', 'Near SDU', 'Kaskelen center', 'Gate City', 'Aksay-3', 'Nauryzbai / Shugyla'];
const roomOptions = ['All', '1', '2', '3', '4+'];
const sortOptions = [
  { value: 'score', label: 'Best Score' },
  { value: 'price-asc', label: 'Cheapest First' },
  { value: 'price-desc', label: 'Most Expensive' },
  { value: 'size', label: 'Largest First' },
  { value: 'per-person', label: 'Best Per Person' }
];

export default function Apartments() {
  const [filters, setFilters] = useState({
    area: 'All',
    district: 'All',
    maxPrice: 400000,
    rooms: 'All'
  });
  const [sort, setSort] = useState('score');
  const [showFilters, setShowFilters] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const filteredApartments = useMemo(() => {
    let result = [...krishaSeedApartments];

    // Apply filters
    if (filters.area !== 'All') {
      result = result.filter(a => a.area === filters.area);
    }
    if (filters.district !== 'All') {
      result = result.filter(a => a.district === filters.district);
    }
    if (filters.maxPrice) {
      result = result.filter(a => a.price <= filters.maxPrice);
    }
    if (filters.rooms !== 'All') {
      const roomNum = parseInt(filters.rooms);
      if (filters.rooms === '4+') {
        result = result.filter(a => a.rooms >= 4);
      } else {
        result = result.filter(a => a.rooms === roomNum);
      }
    }

    // Apply sorting
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'size':
        result.sort((a, b) => (b.sizeM2 || 0) - (a.sizeM2 || 0));
        break;
      case 'per-person':
        result.sort((a, b) => (a.price / a.rooms) - (b.price / b.rooms));
        break;
      case 'score':
      default:
        result.sort((a, b) => b.score - a.score);
    }

    return result;
  }, [filters, sort]);

  const toggleCompare = (id) => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const clearFilters = () => {
    setFilters({
      area: 'All',
      district: 'All',
      maxPrice: 400000,
      rooms: 'All'
    });
  };

  const hasActiveFilters = filters.area !== 'All' || filters.district !== 'All' || filters.rooms !== 'All' || filters.maxPrice < 400000;

  const compareApartments = krishaSeedApartments.filter(a => compareIds.includes(a.id));

  // Smart badges for apartments
  const getSmartBadges = (apartment) => {
    const badges = [];
    const perPerson = apartment.price / apartment.rooms;

    if (apartment.district === 'Near SDU' || apartment.address.toLowerCase().includes('sdu')) {
      badges.push({ label: 'Near SDU', variant: 'success', icon: GraduationCap });
    }
    if (perPerson < 100000) {
      badges.push({ label: 'Best Value', variant: 'primary', icon: DollarSign });
    }
    if (apartment.score >= 85) {
      badges.push({ label: 'Top Rated', variant: 'gradient', icon: Sparkles });
    }
    if (apartment.riskLevel === 'low') {
      badges.push({ label: 'Low Risk', variant: 'success' });
    }

    return badges;
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 mb-4">
          <Building2 className="w-4 h-4 text-brand-600" />
          <span className="text-sm font-bold text-brand-600">Apartment Search</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
          Browse Apartments
        </h1>
        <p className="text-slate-600 max-w-2xl">
          Find the perfect apartment for you and your roommates. Filter by location, price, and rooms, then compare your favorites side by side.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Button 
          variant={showFilters ? 'primary' : 'secondary'} 
          size="sm"
          icon={SlidersHorizontal}
          onClick={() => setShowFilters(!showFilters)}
        >
          Filters {hasActiveFilters && `(${[filters.area, filters.district, filters.rooms].filter(x => x !== 'All').length})`}
        </Button>

        {compareIds.length > 0 && (
          <Button 
            variant="outline" 
            size="sm"
            icon={Scale}
            onClick={() => setShowCompare(true)}
          >
            Compare ({compareIds.length})
          </Button>
        )}

        <Link to="/apartments/analyze">
          <Button variant="ghost" size="sm" icon={Sparkles}>
            AI Analyzer
          </Button>
        </Link>

        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear filters
          </button>
        )}

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Sort:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card className="mb-6 animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Area</label>
              <select
                value={filters.area}
                onChange={(e) => setFilters({ ...filters, area: e.target.value, district: 'All' })}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                {areas.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">District</label>
              <select
                value={filters.district}
                onChange={(e) => setFilters({ ...filters, district: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Rooms</label>
              <select
                value={filters.rooms}
                onChange={(e) => setFilters({ ...filters, rooms: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                {roomOptions.map(room => (
                  <option key={room} value={room}>{room === 'All' ? 'All Rooms' : `${room} room${room !== '1' ? 's' : ''}`}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Max Price: {filters.maxPrice.toLocaleString()} ₸
              </label>
              <input
                type="range"
                min="100000"
                max="400000"
                step="10000"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full accent-brand-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>100k</span>
                <span>400k</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">
          Showing <span className="font-bold text-slate-700">{filteredApartments.length}</span> apartments
        </p>
        {compareIds.length > 0 && (
          <p className="text-sm text-brand-600 font-semibold">
            {compareIds.length} selected for comparison (max 3)
          </p>
        )}
      </div>

      {/* Apartments Grid */}
      {filteredApartments.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredApartments.map(apartment => (
            <ApartmentCard
              key={apartment.id}
              apartment={apartment}
              smartBadges={getSmartBadges(apartment)}
              isComparing={compareIds.includes(apartment.id)}
              onToggleCompare={() => toggleCompare(apartment.id)}
              canCompare={compareIds.length < 3 || compareIds.includes(apartment.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Building2}
          title="No apartments found"
          description="Try adjusting your filters or check back later for new listings."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          }
        />
      )}

      {/* Compare Modal */}
      {showCompare && compareApartments.length > 0 && (
        <ApartmentCompare
          apartments={compareApartments}
          onClose={() => setShowCompare(false)}
          onRemove={(id) => toggleCompare(id)}
        />
      )}
    </main>
  );
}

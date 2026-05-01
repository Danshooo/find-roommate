import { useMemo, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import { useUserStore } from '../store/userStore.js';
import { analyzeApartmentLocally } from '../utils/apartmentScoring.js';
import { api } from '../services/api.js';
import { krishaSeedApartments } from '../data/krishaSeedApartments.js';

function toForm(listing) {
  return {
    url: listing.sourceUrl || '',
    listingText: listing.listingText || listing.description || '',
    price: listing.price || 0,
    address: listing.address || '',
    rooms: listing.rooms || 1
  };
}

export default function ApartmentAnalyzer() {
  const user = useUserStore((s) => s.user);
  const [selectedSeedId, setSelectedSeedId] = useState(krishaSeedApartments[0]?.id || '');
  const [form, setForm] = useState({
    url: '',
    listingText: '2-room apartment in Kaskelen near SDU. Deposit required. Clean flat, close to bus stop.',
    price: 200000,
    address: 'Kaskelen near SDU',
    rooms: 2
  });
  const [result, setResult] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedSeed = useMemo(
    () => krishaSeedApartments.find((x) => x.id === selectedSeedId),
    [selectedSeedId]
  );

  function importSelectedKrishaListing() {
    if (!selectedSeed) return;
    setForm(toForm(selectedSeed));
    setNote(
      'Imported from mock Krisha database. This is a safe demo seed: the app stores source links and metadata, but it does not scrape Krisha.kz automatically.'
    );
  }

  async function analyze() {
    const textForAI = JSON.stringify(form);
    const urlOnly = form.url && !form.listingText.trim();
    const local = analyzeApartmentLocally(form, user);
    setResult(urlOnly ? { ...local, cons: [...local.cons, 'Only a URL was provided. The demo does not scrape real websites automatically.'] } : local);
    setLoading(true);
    try {
      const data = await api.apartmentAnalysis({ listingText: textForAI, form, userProfile: user });
      setResult(data.analysis);
      if (data.fallback) setNote('AI fallback mode was used. Add GROQ_API_KEY in server/.env for Groq analysis.');
    } catch {
      setResult(local);
      setNote('Backend is offline, so local rule-based analysis was used.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-600">Apartment risk analyzer</div>
      <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Apartment Analyzer</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Import a Krisha.kz seed link from the mock database, paste listing text, or analyze apartment details manually.
        For a production product, real scraping must respect website Terms of Service or use approved data access.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <Card>
          <div className="grid gap-4">
            <div className="rounded-[1.5rem] border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-700">Krisha.kz mock database</p>
              <label className="mt-3 block">
                <span className="text-sm font-bold text-slate-700">Choose collected listing/source link</span>
                <select
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-4 font-bold outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
                  value={selectedSeedId}
                  onChange={(e) => setSelectedSeedId(e.target.value)}
                >
                  {krishaSeedApartments.map((item) => (
                    <option key={item.id} value={item.id}>{item.title} · {item.price.toLocaleString()} ₸</option>
                  ))}
                </select>
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={importSelectedKrishaListing}>Import selected listing</Button>
                {selectedSeed?.sourceUrl && (
                  <a className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-700 shadow-soft" href={selectedSeed.sourceUrl} target="_blank" rel="noreferrer">
                    Open Krisha source
                  </a>
                )}
              </div>
            </div>

            <Input label="Krisha.kz link / listing URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://krisha.kz/a/show/..." />
            <div className="grid gap-4 sm:grid-cols-3">
              <Input label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
              <Input label="Rooms" type="number" value={form.rooms} onChange={(e) => setForm({ ...form, rooms: Number(e.target.value) })} />
              <Input label="Preferred area" value={user.preferredArea} readOnly />
            </div>
            <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <label>
              <span className="text-sm font-bold text-slate-700">Listing text</span>
              <textarea
                className="mt-2 min-h-44 w-full rounded-2xl border border-slate-200 bg-white p-4 font-medium outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
                value={form.listingText}
                onChange={(e) => setForm({ ...form, listingText: e.target.value })}
                placeholder="Paste description, deposit information, address, owner details, conditions..."
              />
            </label>
            {note && <p className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-600">{note}</p>}
            <Button onClick={analyze} disabled={loading}>{loading ? 'Analyzing...' : 'Analyze Apartment'}</Button>
          </div>
        </Card>

        <Card>
          {result ? (
            <div>
              <div className="text-center">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Apartment Score</p>
                <h2 className="mt-2 text-6xl font-black text-brand-600">{result.score}/100</h2>
                <p className="mt-3 text-slate-600">Best for: <b>{result.bestFor}</b></p>
                <p className="font-bold">Estimated per person: {result.estimatedPricePerPerson?.toLocaleString()} ₸</p>
              </div>
              <Section title="Pros" items={result.pros} />
              <Section title="Cons" items={result.cons} />
              <Section title="Red Flags" items={result.redFlags} danger />
              <p className="mt-5 rounded-2xl bg-brand-50 p-4 font-bold leading-6 text-slate-700">{result.recommendation}</p>
            </div>
          ) : (
            <div className="grid h-full min-h-[420px] place-items-center rounded-[1.5rem] bg-slate-50 p-6 text-center">
              <div>
                <p className="text-5xl">🏠</p>
                <h2 className="mt-4 text-2xl font-black">Analysis result will appear here</h2>
                <p className="mt-2 text-slate-500">The analyzer checks price, rooms, area, deposit, red flags, and fit for roommates.</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}

function Section({ title, items = [], danger = false }) {
  return (
    <div className="mt-5">
      <h3 className="font-black">{title}</h3>
      <ul className={`mt-2 list-disc space-y-1 pl-6 text-sm ${danger ? 'text-rose-600' : 'text-slate-600'}`}>
        {items.length ? items.map((x) => <li key={x}>{x}</li>) : <li>No data found</li>}
      </ul>
    </div>
  );
}

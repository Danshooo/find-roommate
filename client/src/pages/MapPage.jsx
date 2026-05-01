import { useEffect, useMemo, useState } from 'react';
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import ApartmentCard from '../components/ApartmentCard.jsx';
import { mockApartments } from '../data/mockApartments.js';
import { useUserStore } from '../store/userStore.js';

const icon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const cityBounds = [
  [43.05, 76.43],
  [43.35, 77.05]
];

const areaCenters = {
  Kaskelen: [43.205, 76.62],
  Almaty: [43.238, 76.93]
};

function MapAutoFix({ apartments }) {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
      if (apartments.length > 0) {
        const bounds = L.latLngBounds(apartments.map((a) => a.coordinates));
        map.fitBounds(bounds.pad(0.25));
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [map, apartments]);
  return null;
}

export default function MapPage() {
  const user = useUserStore((s) => s.user);
  const [preferredOnly, setPreferredOnly] = useState(false);
  const [selected, setSelected] = useState(mockApartments[0]);

  const apartments = useMemo(() => {
    return preferredOnly ? mockApartments.filter((a) => a.area === user.preferredArea) : mockApartments;
  }, [preferredOnly, user.preferredArea]);

  const preferredCenter = areaCenters[user.preferredArea] || areaCenters.Kaskelen;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-600">
            Krisha.kz apartment map
          </div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Map-based apartment search</h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            All apartment markers are based on Krisha.kz seed records. Select a marker or card to inspect price,
            rooms, area, floor, deposit, description, roommate fit, risks, and the source link.
          </p>
        </div>
        <Button onClick={() => setPreferredOnly((v) => !v)} variant={preferredOnly ? 'secondary' : 'primary'}>
          {preferredOnly ? 'Show all areas' : 'Show only my preferred area'}
        </Button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_1.05fr]">
        <Card className="p-3">
          <div className="relative h-[620px] overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-100">
            <MapContainer
              center={preferredCenter}
              zoom={12}
              minZoom={10}
              maxZoom={16}
              maxBounds={cityBounds}
              maxBoundsViscosity={1.0}
              scrollWheelZoom={false}
              className="z-0 h-full w-full"
            >
              <MapAutoFix apartments={apartments} />
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Circle
                center={preferredCenter}
                radius={4500}
                pathOptions={{ color: '#126be8', fillColor: '#2589ff', fillOpacity: 0.08, weight: 2 }}
              />
              {apartments.map((a) => (
                <Marker key={a.id} position={a.coordinates} icon={icon} eventHandlers={{ click: () => setSelected(a) }}>
                  <Popup>
                    <b>{a.title}</b><br />
                    {a.address}<br />
                    {a.price.toLocaleString()} ₸ · {a.rooms} rooms · {a.sizeM2 || 'N/A'} m²<br />
                    Score: {a.score}/100<br />
                    <a href={a.sourceUrl} target="_blank" rel="noreferrer">Open Krisha</a>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
          <p className="px-3 pt-3 text-xs font-semibold text-slate-500">
            Tip: dragging is restricted to the demo area. The blue circle simulates the preferred search zone.
          </p>
        </Card>

        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-600">Selected Krisha apartment</p>
                <h2 className="mt-2 text-2xl font-black">{selected.title}</h2>
                <p className="mt-1 text-slate-600">{selected.address}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">Krisha.kz</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Detail label="Price" value={`${selected.price.toLocaleString()} ₸`} />
              <Detail label="Rooms" value={selected.rooms} />
              <Detail label="Area" value={selected.sizeM2 ? `${selected.sizeM2} m²` : 'N/A'} />
              <Detail label="Floor" value={selected.floor || 'N/A'} />
              <Detail label="Deposit" value={selected.deposit ? `${selected.deposit.toLocaleString()} ₸` : 'N/A'} />
              <Detail label="Per person" value={`${Math.round(selected.price / Math.max(selected.rooms, 1)).toLocaleString()} ₸`} />
              <Detail label="Furniture" value={selected.furnished || 'N/A'} wide />
              <Detail label="Owner type" value={selected.ownerType || 'N/A'} wide />
            </div>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-slate-400">Description</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{selected.description}</p>
            </div>

            <div className="mt-4 rounded-2xl bg-blue-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-brand-600">Roommate fit</p>
              <p className="mt-2 text-sm leading-6 text-slate-700"><b>{selected.bestFor}</b>. {selected.commuteNote}</p>
              <p className="mt-2 text-sm">Inside preferred area: <b>{selected.area === user.preferredArea ? 'Yes' : 'No'}</b></p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <MiniList title="Pros" items={selected.pros} />
              <MiniList title="Risks / checks" items={[...(selected.cons || []), ...(selected.redFlags || [])]} danger />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {selected.sourceUrl && (
                <a
                  className="inline-flex rounded-2xl bg-slate-900 px-4 py-2 text-sm font-black text-white hover:bg-slate-700"
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open exact Krisha listing
                </a>
              )}
              {selected.searchUrl && (
                <a
                  className="inline-flex rounded-2xl bg-slate-100 px-4 py-2 text-sm font-black text-slate-700 hover:bg-slate-200"
                  href={selected.searchUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open source search page
                </a>
              )}
            </div>
          </Card>

          <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
            {apartments.map((a) => (
              <ApartmentCard key={a.id} apartment={a} onClick={() => setSelected(a)} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function Detail({ label, value, wide = false }) {
  return (
    <div className={`${wide ? 'col-span-2' : ''} rounded-2xl bg-slate-50 p-3`}>
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-black text-slate-800">{value}</p>
    </div>
  );
}

function MiniList({ title, items = [], danger = false }) {
  return (
    <div className="rounded-2xl border border-slate-100 p-4">
      <p className="text-sm font-black">{title}</p>
      <ul className={`mt-2 list-disc space-y-1 pl-4 text-xs leading-5 ${danger ? 'text-rose-600' : 'text-slate-600'}`}>
        {items.length ? items.slice(0, 5).map((item) => <li key={item}>{item}</li>) : <li>No data</li>}
      </ul>
    </div>
  );
}

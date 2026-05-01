import Card from './Card.jsx';

export default function ApartmentCard({ apartment, onClick }) {
  const perPerson = Math.round(apartment.price / Math.max(apartment.rooms, 1));

  return (
    <Card className="cursor-pointer transition hover:-translate-y-1" onClick={onClick}>
      <div className="flex justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black text-slate-900">{apartment.title}</h3>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-black text-emerald-700">
              {apartment.sourceName || 'Krisha.kz'}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-500">{apartment.address}</p>
        </div>
        <span className="h-fit rounded-full bg-brand-50 px-3 py-1 text-sm font-black text-brand-600">{apartment.score}/100</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <Info label="Price" value={`${apartment.price.toLocaleString()} ₸`} />
        <Info label="Rooms" value={apartment.rooms} />
        <Info label="Area" value={apartment.sizeM2 ? `${apartment.sizeM2} m²` : 'N/A'} />
        <Info label="Floor" value={apartment.floor || 'N/A'} />
        <Info label="Deposit" value={apartment.deposit ? `${apartment.deposit.toLocaleString()} ₸` : 'N/A'} />
        <Info label="Per person" value={`${perPerson.toLocaleString()} ₸`} />
      </div>

      <p className="mt-3 text-sm text-slate-600 line-clamp-2">{apartment.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">Risk: {apartment.riskLevel}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">{apartment.bestFor}</span>
        {apartment.sourceUrl && (
          <a
            className="rounded-full bg-slate-900 px-3 py-1 text-xs font-black text-white hover:bg-slate-700"
            href={apartment.sourceUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            Open Krisha
          </a>
        )}
      </div>
    </Card>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-2">
      <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-0.5 font-black text-slate-800">{value}</p>
    </div>
  );
}

import { lazy, Suspense, useEffect, useState } from 'react';
import { Share2, Download, Search, X, Globe, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { countries, travelStats, type TravelPlace, type TravelTrip } from '@/lib/travel';
import travelData from '@/data/travel.json';

const Map = lazy(() => import('./TravelMap'));
// The map's data lives in src/data/travel.json. Edit that file to add places or trips.
const data = travelData as { places: TravelPlace[]; trips: TravelTrip[] };

export function TravelJournal() {
  const owner = false;
  const [tab, setTab] = useState<'visited' | 'wishlist' | 'trips'>('visited');
  const [continent, setContinent] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [listOpen, setListOpen] = useState(false);
  const stats = travelStats(data.places);
  const country = countries.find(c => c.code === selected);
  const status = data.places.find(p => p.code === selected)?.status;
  const continentNames = ['All', 'Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'];
  const listed = countries.filter(c => (continent === 'All' || c.continent === continent) && c.name.toLowerCase().includes(search.toLowerCase()) && (owner && search ? true : data.places.some(p => p.code === c.code && p.status === tab)));
  const tripList = data.trips.filter(t => { const c = countries.find(c => c.code === t.country_code); return (continent === 'All' || c?.continent === continent) && `${t.city} ${c?.name}`.toLowerCase().includes(search.toLowerCase()); });
  const shown = tab === 'trips' ? tripList.length : listed.length;
  const listNoun = tab === 'trips' ? 'city visits' : tab === 'wishlist' ? 'wishlist places' : 'visited places';
  useEffect(() => { if (new URLSearchParams(window.location.search).get('travel') === '1') document.getElementById('travel-map')?.scrollIntoView(); }, []);
  useEffect(() => {
    if (!selected || listOpen) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('travel-detail')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }, [selected, listOpen]);
  const share = async () => {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}?travel=1`;
    try {
      if (navigator.share) await navigator.share({ title: 'Pablo’s travels | Trips Decoded', text: `${stats.destinations} destinations, ${stats.continents} continents.`, url });
      else { await navigator.clipboard.writeText(url); setMessage('Travel map link copied.'); }
    } catch (e) { if (!(e instanceof DOMException && e.name === 'AbortError')) setMessage('Sharing is unavailable. Try downloading the travel summary.'); }
  };
  const download = () => {
    const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = 1400;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const css = getComputedStyle(document.documentElement);
    ctx.fillStyle = css.getPropertyValue('--background').trim(); ctx.fillRect(0, 0, 1200, 1400);
    ctx.fillStyle = css.getPropertyValue('--heading').trim(); ctx.font = '600 48px sans-serif'; ctx.fillText('Trips Decoded', 70, 110);
    ctx.font = '600 80px sans-serif'; ctx.fillText('Pablo’s travels', 70, 230);
    ctx.font = '32px sans-serif'; ctx.fillText(`${stats.destinations} destinations  ·  ${stats.continents} continents`, 70, 300);
    const visited = countries.filter(c => data.places.some(p => p.code === c.code && p.status === 'visited'));
    ctx.font = '22px sans-serif';
    visited.forEach((c, i) => { ctx.fillText(c.name, 70 + Math.floor(i / 22) * 370, 395 + (i % 22) * 38, 340); });
    ctx.font = '24px sans-serif'; ctx.fillText('@tripsdecoded', 70, 1320);
    canvas.toBlob(blob => { if (!blob) return; const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'pablo-travel-summary.png'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
  };
  return <section id="travel-map" className="border-b border-border">
    <div className="mx-auto max-w-6xl px-5 pt-20 lg:px-8 lg:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div><p className="eyebrow">My world, decoded</p><h2 className="mt-5 text-4xl sm:text-5xl">Pablo’s travels</h2><p className="mt-4 text-muted-foreground">The places I’ve been, and the journeys still to come.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => void share()}><Share2 />Share map</Button><Button variant="outline" size="icon" title="Download travel summary" aria-label="Download travel summary" onClick={download}><Download /></Button></div>
      </div>
      <dl className="my-10 grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
        {[['Destinations', stats.destinations], ['Countries', stats.sovereignCount], ['Continents', stats.continents], ['Of 195 countries', `${stats.percentage}%`]].map(([label, value]) => <div key={label}><dd className="font-display text-4xl font-semibold text-heading">{value}</dd><dt className="mt-2 text-sm text-muted-foreground">{label}</dt></div>)}
      </dl>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-sm"><Globe className="h-4 w-4" /><select className="travel-input" aria-label="Filter by continent" value={continent} onChange={e => setContinent(e.target.value)}>{continentNames.map(c => <option key={c}>{c}</option>)}</select></label>
        <div className="flex gap-5 text-xs text-muted-foreground"><span className="flex items-center gap-2"><i className="travel-dot" data-status="visited" />Visited</span><span className="flex items-center gap-2"><i className="travel-dot" data-status="wishlist" />Wishlist</span></div>
      </div>
    </div>
    <Suspense fallback={<div className="map-frame grid place-items-center bg-secondary text-muted-foreground">Loading the world…</div>}><Map places={data.places} trips={data.trips} selected={selected} continent={continent} onSelect={setSelected} /></Suspense>
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 lg:px-8">
      <p className="mb-8 text-xs leading-relaxed text-muted-foreground">Country statistics use 193 UN members plus Palestine and Vatican City. Hong Kong and Macau count separately as destinations. Boundaries are illustrative, not a statement about disputed borders.</p>
      {country && <div id="travel-detail" className="mb-8 border-y border-border py-6">
        <div className="flex items-center justify-between"><div><p className="eyebrow">{country.continent}</p><h3 className="mt-2 text-3xl">{country.name}</h3><p className="mt-2 text-muted-foreground">{status === 'visited' ? 'Visited' : status === 'wishlist' ? 'On my wishlist' : 'Not yet visited'}</p></div><Button size="icon" variant="ghost" aria-label="Close destination" onClick={() => setSelected(null)}><X /></Button></div>
        {data.trips.filter(t => t.country_code === selected).map(t => <div key={t.id} className="mt-4 border-t border-border pt-4"><h4 className="font-semibold">{t.city}</h4><p className="text-sm text-muted-foreground">{t.visited_on}</p><p className="mt-2 whitespace-pre-wrap text-sm">{t.notes}</p></div>)}
      </div>}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex gap-1" role="tablist" aria-label="Travel journal views">{(['visited', 'wishlist', 'trips'] as const).map(t => <Button key={t} role="tab" aria-selected={tab === t} variant={tab === t ? 'default' : 'ghost'} onClick={() => { setTab(t); setListOpen(true); }}>{t === 'visited' ? 'Visited' : t === 'wishlist' ? 'Wishlist' : 'Cities & trips'}</Button>)}</div>
        <label className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input aria-label="Search destinations" className="travel-input pl-9" placeholder="Search destinations" value={search} onChange={e => { setSearch(e.target.value); if (e.target.value) setListOpen(true); }} /></label>
      </div>
      <button type="button" aria-expanded={listOpen} aria-controls="travel-list-panel" onClick={() => setListOpen(v => !v)} className="flex w-full items-center justify-between gap-3 py-3 text-left text-sm text-muted-foreground">
        <span>{shown} {listNoun}</span>
        <span className="flex items-center gap-2 text-foreground">{listOpen ? 'Hide list' : 'Show list'}<ChevronDown className={`h-4 w-4 transition-transform duration-200 ${listOpen ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
      </button>
      {listOpen && <div id="travel-list-panel" className="max-h-[26rem] overflow-y-auto">{tab === 'trips' ? <div className="py-2">{tripList.map(t => <div className="flex items-start justify-between border-b border-border py-4" key={t.id}><div><h3 className="text-xl">{t.city}</h3><p className="mt-1 text-sm text-muted-foreground">{countries.find(c => c.code === t.country_code)?.name}{t.visited_on ? ` · ${t.visited_on}` : ''}</p><p className="mt-2 whitespace-pre-wrap text-sm">{t.notes}</p></div></div>)}{tripList.length === 0 && <p className="py-4 text-muted-foreground">{search ? 'No trips match this search.' : 'No city visits or trips added yet.'}</p>}</div> : <div className="grid gap-x-6 py-2 sm:grid-cols-2 lg:grid-cols-3">{listed.map(c => <Button key={c.code} variant="ghost" className="h-auto justify-start border-b border-border py-3 text-left" onClick={() => { setSelected(c.code); setListOpen(false); }}><i className="travel-dot" data-status={data.places.find(p => p.code === c.code)?.status} /><span className="whitespace-normal">{c.name}</span></Button>)}{listed.length === 0 && <p className="col-span-full py-4 text-muted-foreground">{tab === 'wishlist' && !search ? 'No wishlist destinations added yet.' : 'No destinations match this search.'}</p>}</div>}</div>}
      <p role="status" className="min-h-6 text-sm text-muted-foreground">{message}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-xs text-muted-foreground">
        <p>Boundary data: Natural Earth · Country metadata: GeoNames</p>
      </div>
    </div>
  </section>;
}
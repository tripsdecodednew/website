import { useMemo, useRef, useState } from 'react';
import { geoArea, geoEqualEarth, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import { Button } from '@/components/ui/button';
import { Maximize, RotateCcw, Plus, Minus } from 'lucide-react';
import { countries, type TravelPlace, type TravelTrip } from '@/lib/travel';
import boundaries from '@/data/country-boundaries.json';

// Natural Earth uses GeoJSON winding; d3 expects the smaller spherical polygon.
const features = boundaries.features.filter(f => f.properties.code !== 'AQ').map(f => {
  const polygons = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  const coordinates = polygons.map(polygon => {
    const rings = polygon as number[][][];
    const geometry = { type: 'Polygon', coordinates: rings } as GeoPermissibleObjects;
    return geoArea(geometry) > 2 * Math.PI ? rings.map(ring => [...ring].reverse()) : rings;
  });
  return { type: 'Feature' as const, properties: f.properties, geometry: { type: 'MultiPolygon' as const, coordinates } };
});
const projection = geoEqualEarth().fitExtent([[20, 30], [980, 510]], { type: 'FeatureCollection', features });
const path = geoPath(projection);
const shapes = features.map(f => ({ code: f.properties.code, name: countries.find(c => c.code === f.properties.code)?.name ?? f.properties.name, continent: countries.find(c => c.code === f.properties.code)?.continent, known: countries.some(c => c.code === f.properties.code), d: path(f) ?? '', center: path.centroid(f) }));

export default function TravelMap({ places, trips, selected, continent, onSelect }: { places: TravelPlace[]; trips: TravelTrip[]; selected: string | null; continent: string; onSelect: (code: string) => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState('');
  const states = useMemo(() => new Map(places.map(p => [p.code, p.status])), [places]);
  const selectedShape = shapes.find(s => s.code === selected);
  const center: [number, number] = zoom > 1 && selectedShape ? selectedShape.center : [500, 270];
  const select = (code: string) => onSelect(code);
  return <div ref={frame} className="relative map-frame border-y border-border">
    <svg viewBox={`${center[0] - 500 / zoom} ${center[1] - 270 / zoom} ${1000 / zoom} ${540 / zoom}`} className="h-full w-full" aria-label="Pablo's interactive visited-destination map">
      {shapes.map((s, i) => s.known ? <path key={s.code} d={s.d} className="world-country" data-status={states.get(s.code) ?? 'unvisited'} data-selected={s.code === selected} data-dimmed={continent !== 'All' && s.continent !== continent} role="button" tabIndex={0} aria-label={`${s.name}, ${states.get(s.code) ?? 'not yet visited'}`} aria-pressed={s.code === selected} onClick={() => select(s.code)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(s.code); } }}><title>{s.name}</title></path> : <path key={`${s.code}-${i}`} d={s.d} className="world-country" data-status="unvisited" data-dimmed={continent !== 'All' && s.continent !== continent} aria-hidden="true"><title>{s.name}</title></path>)}
      {trips.filter(t => t.latitude !== null && t.longitude !== null).map(t => {
        const point = projection([t.longitude ?? 0, t.latitude ?? 0]);
        if (!point) return null;
        return <circle key={t.id} cx={point[0]} cy={point[1]} r={3 / zoom} className="world-marker" role="button" tabIndex={0} aria-label={t.city} onClick={() => select(t.country_code)} onKeyDown={e => { if (e.key === 'Enter') select(t.country_code); }}><title>{t.city}</title></circle>;
      })}
      {([['HK', 114.17, 22.32], ['MO', 113.54, 22.2], ['VA', 12.45, 41.9]] as const).filter(([code]) => states.has(code)).map(([code, lng, lat]) => {
        const point = projection([lng, lat]);
        if (!point) return null;
        const name = countries.find(c => c.code === code)?.name ?? code;
        return <circle key={code} cx={point[0]} cy={point[1]} r={2.5 / zoom} className="world-country" data-status={states.get(code)} data-selected={selected === code} role="button" tabIndex={0} aria-label={`${name}, ${states.get(code)}`} onClick={() => select(code)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(code); } }}><title>{name}</title></circle>;
      })}
    </svg>
    <div className="absolute left-4 top-4 flex gap-2">
      <Button variant="outline" size="icon" title="Zoom in" aria-label="Zoom in" disabled={zoom >= 4} onClick={() => setZoom(z => Math.min(4, z + .5))}><Plus /></Button>
      <Button variant="outline" size="icon" title="Zoom out" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - .5))}><Minus /></Button>
      <Button variant="outline" size="icon" title="Reset world view" aria-label="Reset world view" onClick={() => setZoom(1)}><RotateCcw /></Button>
      <Button variant="outline" size="icon" title="Fullscreen map" aria-label="Fullscreen map" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void frame.current?.requestFullscreen().catch(() => setError('Fullscreen is unavailable in this browser.')); }}><Maximize /></Button>
    </div>
    {error && <p role="status" className="absolute bottom-4 left-4 bg-background p-3 text-sm">{error}</p>}
  </div>;
}

import countries from '@/data/countries.json';

export { countries };
export type TravelPlace = { code: string; status: 'visited' | 'wishlist' };
export type TravelTrip = { id: string; country_code: string; city: string; visited_on: string | null; notes: string; latitude: number | null; longitude: number | null };
export function travelStats(places: TravelPlace[]) {
  const codes = new Set(places.filter(p => p.status === 'visited').map(p => p.code));
  const visited = countries.filter(c => codes.has(c.code));
  // UN members plus the Holy See and Palestine. Territories remain separate destinations.
  const territories = new Set(['HK', 'MO']);
  const sovereignCount = visited.filter(c => !territories.has(c.code)).length;
  return { destinations: visited.length, sovereignCount, percentage: Math.round(sovereignCount / 195 * 100), continents: new Set(visited.map(c => c.continent)).size };
}
export function canEditTravel(role: string | null | undefined) { return role === 'admin'; }
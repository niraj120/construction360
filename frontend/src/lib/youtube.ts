/**
 * Construction topics shown in the YouTube tile, rotated round-robin.
 * Each opens a YouTube search, so links never go stale. Edit freely.
 */
export interface YouTubePick { title: string; tag: string; query: string; hue: number }

export const youtubePicks: YouTubePick[] = [
  { title: 'Aluminium formwork (Mivan) cycle explained', tag: 'Formwork', query: 'aluminium formwork mivan construction cycle', hue: 210 },
  { title: 'Concrete slump test on site', tag: 'Concrete', query: 'concrete slump test on site procedure', hue: 30 },
  { title: 'Rebar detailing & cover blocks', tag: 'Reinforcement', query: 'rebar detailing cover blocks site inspection', hue: 0 },
  { title: 'High-rise tower construction time-lapse', tag: 'High-rise', query: 'high rise residential tower construction time lapse', hue: 260 },
  { title: 'Terrace waterproofing best practices', tag: 'Waterproofing', query: 'terrace waterproofing best practices construction', hue: 190 },
  { title: 'Scaffolding safety inspection checklist', tag: 'Safety', query: 'scaffolding safety inspection checklist', hue: 140 },
  { title: 'Tower crane operation & safety', tag: 'Safety', query: 'tower crane operation safety construction site', hue: 45 },
  { title: 'Concrete curing methods', tag: 'Concrete', query: 'concrete curing methods construction', hue: 330 },
  { title: 'Plaster & finishing quality checks', tag: 'Finishing', query: 'plaster finishing quality check construction', hue: 100 },
  { title: 'Post-tensioned slab construction', tag: 'Structure', query: 'post tensioned slab construction process', hue: 280 },
]

export const youtubeSearchUrl = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`

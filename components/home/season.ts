export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof seasons)[number];
export type SeasonPreference = Season | 'auto';
export const seasonStorageKey = 'blog-home-season';

// Meteorological seasons, using the visitor's local Northern Hemisphere month.
export const monthSeasons: Season[] = [
  'winter',
  'winter',
  'spring',
  'spring',
  'spring',
  'summer',
  'summer',
  'summer',
  'autumn',
  'autumn',
  'autumn',
  'winter',
];

export function isSeasonPreference(value: unknown): value is SeasonPreference {
  return value === 'auto' || seasons.some((season) => season === value);
}

// Runs immediately after the homepage shell is parsed, before its content paints.
// Only the decorative data attribute changes; React's rendered content stays stable.
export const seasonInitScript = `(() => {
  const root = document.getElementById('seasonal-home');
  let preference = 'auto';
  try { preference = localStorage.getItem('${seasonStorageKey}') || 'auto'; } catch {}
  const seasons = ${JSON.stringify(seasons)};
  root.dataset.season = seasons.includes(preference)
    ? preference
    : ${JSON.stringify(monthSeasons)}[new Date().getMonth()];
})();`;

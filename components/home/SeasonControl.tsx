'use client';

import { isSeasonPreference, monthSeasons, seasonStorageKey, seasons } from './season';
import { useEffect, useRef, useState } from 'react';
import type { SeasonPreference } from './season';

export default function SeasonControl() {
  const [preference, setPreference] = useState<SeasonPreference>('auto');
  const preferenceRef = useRef<SeasonPreference>('auto');

  function applyPreference(value: SeasonPreference) {
    preferenceRef.current = value;
    setPreference(value);
    const root = document.getElementById('seasonal-home');
    if (root) {
      root.dataset.season = value === 'auto' ? monthSeasons[new Date().getMonth()] : value;
    }
  }

  useEffect(() => {
    const root = document.getElementById('seasonal-home');
    if (!root) return;

    function readPreference() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(seasonStorageKey);
      } catch {
        // Storage can be unavailable in private or restricted browsing.
      }
      applyPreference(isSeasonPreference(saved) ? saved : 'auto');
    }
    readPreference();

    let visible = false;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateMotion() {
      if (root) {
        root.dataset.motion = visible && !document.hidden && !motion.matches ? 'running' : 'paused';
      }
    }
    function onVisibilityChange() {
      applyPreference(preferenceRef.current);
      updateMotion();
    }
    const illustration = root.querySelector('.seasonal-scene');
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    if (illustration) observer.observe(illustration);

    // Re-evaluate Auto at local midnight, including a month/season boundary.
    let timer: ReturnType<typeof setTimeout>;
    function scheduleMidnight() {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      timer = setTimeout(
        () => {
          applyPreference(preferenceRef.current);
          scheduleMidnight();
        },
        midnight.getTime() - now.getTime() + 100
      );
    }
    scheduleMidnight();
    function onStorage(event: StorageEvent) {
      if (event.key === seasonStorageKey || event.key === null) readPreference();
    }
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onVisibilityChange);
    window.addEventListener('storage', onStorage);
    motion.addEventListener('change', updateMotion);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onVisibilityChange);
      window.removeEventListener('storage', onStorage);
      motion.removeEventListener('change', updateMotion);
      root.dataset.motion = 'paused';
    };
  }, []);

  return (
    <div className="season-control">
      <label htmlFor="home-season">Scene season</label>
      <select
        id="home-season"
        value={preference}
        onChange={(event) => {
          const value = event.target.value;
          if (!isSeasonPreference(value)) return;
          applyPreference(value);
          try {
            if (value === 'auto') localStorage.removeItem(seasonStorageKey);
            else localStorage.setItem(seasonStorageKey, value);
          } catch {
            // The selection still works for this visit without local storage.
          }
        }}
        aria-describedby="season-help"
      >
        <option value="auto">Auto</option>
        {seasons.map((season) => (
          <option key={season} value={season}>
            {season[0].toUpperCase() + season.slice(1)}
          </option>
        ))}
      </select>
      <span id="season-help" className="sr-only">
        Auto follows your local month, using Northern Hemisphere seasons. Manual choices are saved
        on this device.
      </span>
    </div>
  );
}

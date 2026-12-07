import { useEffect, useRef, useState } from 'react';
import logo from '../assets/essi-logo.png';

/**
 * True a short moment after `active` turns on, and stays true for a minimum time after it turns off.
 * Quick requests (under `showAfter` ms) never show anything, and the loader never flashes on and off.
 */
export function useDelayedFlag(active: boolean, showAfter = 200, minShown = 500): boolean {
  const [visible, setVisible] = useState(false);
  const shownAt = useRef(0);
  useEffect(() => {
    let timer: number | undefined;
    if (active && !visible) {
      timer = window.setTimeout(() => {
        shownAt.current = Date.now();
        setVisible(true);
      }, showAfter);
    } else if (!active && visible) {
      const wait = Math.max(150, minShown - (Date.now() - shownAt.current));
      timer = window.setTimeout(() => setVisible(false), wait);
    }
    return () => window.clearTimeout(timer);
  }, [active, visible, showAfter, minShown]);
  return visible;
}

/** The loader itself: a green bar across the top and the logo in a spinning ring, centred on the page. */
export function LoaderView({ label }: { label: string }) {
  return (
    <>
      <div className="essi-loader-bar" aria-hidden="true" />
      <div className="essi-loader-overlay" role="status" aria-live="polite" aria-busy="true" aria-label={label}>
        <div className="essi-loader-ring">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" className="essi-loader-track" />
            <circle cx="50" cy="50" r="44" className="essi-loader-arc" />
          </svg>
          <img src={logo} alt="" />
        </div>
      </div>
    </>
  );
}

/**
 * Global loader. Mount once in your App and drive it from your own state (Redux, context, react-query...):
 *   <GlobalLoader active={isLoading} label="Saving…" />
 */
export function GlobalLoader({ active, label = 'Loading…' }: { active: boolean; label?: string }) {
  const visible = useDelayedFlag(active);
  const [shownLabel, setShownLabel] = useState(label);
  if (active && label !== shownLabel) setShownLabel(label);
  return visible ? <LoaderView label={shownLabel} /> : null;
}

/** Shown while a page's code is being downloaded (Suspense fallback). */
export function PageLoader() {
  const visible = useDelayedFlag(true, 200, 0);
  return visible ? <LoaderView label="Loading page…" /> : null;
}

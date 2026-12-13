import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ComponentType, type LazyExoticComponent } from 'react';
import { BrowserRouter, useLocation, type Location } from 'react-router';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import { matchRoute, notFoundRoute, routes, type RouteDef } from './routes';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RouteLoader } from './components/RouteLoader';
import { TransitionContext } from './components/transition-context';

// One lazy component per route, so each page is its own code-split chunk.
const pages = new Map<RouteDef, LazyExoticComponent<ComponentType>>(
  [...routes, notFoundRoute].map((r) => [r, lazy(r.load)]),
);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** How long the loader stays up at minimum, so the transition never flickers. */
const FIRST_LOAD_HOLD = 900;
const NAV_HOLD = 650;

function scrollToHash(hash: string, smooth: boolean) {
  if (!hash) return false;
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  return true;
}

/**
 * Keeps showing the current page while the next one loads behind a full-screen loader,
 * then swaps pages and lifts the loader. Hash links on the same page just scroll.
 */
function TransitionRoutes() {
  const location = useLocation();
  const reduce = useReducedMotion() ?? false;
  const [shown, setShown] = useState<Location>(location);
  const [loading, setLoading] = useState(true);
  const [label, setLabel] = useState(matchRoute(location.pathname).label);
  const shownRef = useRef<Location | null>(null);
  const isFirst = shownRef.current === null;

  useEffect(() => {
    const current = shownRef.current;

    // Same page, different #section: no loader, just scroll there.
    if (current && current.pathname === location.pathname) {
      shownRef.current = location;
      setShown(location);
      scrollToHash(location.hash, !reduce);
      return;
    }

    let cancelled = false;
    const target = matchRoute(location.pathname);
    setLabel(target.label);
    setLoading(true);
    const hold = reduce ? 0 : current ? NAV_HOLD : FIRST_LOAD_HOLD;

    Promise.all([target.load(), wait(hold)]).then(() => {
      if (cancelled) return;
      const first = shownRef.current === null;
      shownRef.current = location;
      setShown(location);
      // Let the new page render under the loader, then jump to the top (or the #section).
      requestAnimationFrame(() => {
        if (!scrollToHash(location.hash, false)) window.scrollTo(0, 0);
        setLoading(false);
        if (!first) document.getElementById('main')?.focus({ preventScroll: true });
      });
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  const route = matchRoute(shown.pathname);
  const Page = pages.get(route)!;

  useEffect(() => {
    document.title = route.title;
  }, [route]);

  const ctx = useMemo(() => ({ ready: !loading }), [loading]);

  return (
    <TransitionContext.Provider value={ctx}>
      <a href="#main" className="skip-link">Skip to content</a>
      {route.chrome && <Header />}
      <main id="main" tabIndex={-1}>
        <Suspense fallback={null}>
          <Page key={shown.pathname} />
        </Suspense>
      </main>
      {route.chrome && <Footer />}
      <AnimatePresence>
        {loading && !reduce && <RouteLoader key="route-loader" label={label} instant={isFirst} />}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <TransitionRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}

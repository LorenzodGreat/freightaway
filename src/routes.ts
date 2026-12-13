import type { ComponentType } from 'react';

export type PageModule = { default: ComponentType };

export type RouteDef = {
  path: string;
  /** Short name shown in the loader ("Loading Rates"). */
  label: string;
  /** Document title. */
  title: string;
  /** Pages with the shared header and footer. Sign in / sign up use their own split layout. */
  chrome: boolean;
  load: () => Promise<PageModule>;
};

export const routes: RouteDef[] = [
  { path: '/', label: 'Home', title: 'Freightaway Shipping — Ship anywhere with confidence', chrome: true, load: () => import('./pages/Home') },
  { path: '/rates', label: 'Rates', title: 'Shipping rates — Freightaway', chrome: true, load: () => import('./pages/Rates') },
  { path: '/track', label: 'Tracking', title: 'Track a shipment — Freightaway', chrome: true, load: () => import('./pages/Track') },
  { path: '/news', label: 'News', title: 'News & updates — Freightaway', chrome: true, load: () => import('./pages/News') },
  { path: '/login', label: 'Sign in', title: 'Sign in — Freightaway', chrome: false, load: () => import('./pages/Login') },
  { path: '/signup', label: 'Sign up', title: 'Create an account — Freightaway', chrome: false, load: () => import('./pages/Signup') },
];

export const notFoundRoute: RouteDef = {
  path: '*',
  label: 'Page',
  title: 'Page not found — Freightaway',
  chrome: true,
  load: () => import('./pages/NotFound'),
};

export function matchRoute(pathname: string): RouteDef {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === clean) ?? notFoundRoute;
}

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/rates', label: 'Rates' },
  { to: '/track', label: 'Track' },
  { to: '/news', label: 'News' },
  { to: '/#faq', label: 'Contact' },
];

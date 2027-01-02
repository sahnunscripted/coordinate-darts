// SPDX-License-Identifier: Apache-2.0

import { Link, Outlet, ScrollRestoration } from 'react-router-dom';
import AppNavigation from './AppNavigation';
import MathPinataLogo from '../components/MathPinataLogo';
import { ROUTE_PATHS } from './routePaths';

/** Shared app shell: skip link, Math Pinata header with primary nav, and page outlet. */
export default function AppLayout() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="topbar site-header">
        <Link className="site-brand" to={ROUTE_PATHS.chooseGameDashboard}>
          <MathPinataLogo />
          <span className="site-brand-name">
            Math <span className="brand-accent">Pinata</span>
          </span>
        </Link>
        <AppNavigation />
      </header>

      <ScrollRestoration />

      <main id="main" className="main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}

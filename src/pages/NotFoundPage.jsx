// SPDX-License-Identifier: Apache-2.0

import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../app/routePaths';

export default function NotFoundPage() {
  return (
    <div className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>That page doesn't exist. Head back to the games to pick an activity.</p>
      <Link className="button button-primary route-back-button" to={ROUTE_PATHS.chooseGameDashboard}>
        Back to Choose a Game
      </Link>
    </div>
  );
}

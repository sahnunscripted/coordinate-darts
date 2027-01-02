// SPDX-License-Identifier: Apache-2.0

import { createPortal } from 'react-dom';
import { useOutletContext } from 'react-router-dom';

/** Renders game-specific controls into the shared GameLayout header slot. */
export default function GameHeaderControls({ children }) {
  const { controlsHost } = useOutletContext();
  if (!controlsHost) return null;
  return createPortal(children, controlsHost);
}

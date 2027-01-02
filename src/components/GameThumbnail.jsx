// SPDX-License-Identifier: Apache-2.0

import { DefaultThumbnail } from './GameThumbnails';

/** Dispatches game card artwork from the game's registry entry, with a shared fallback. */
export default function GameThumbnail({ game }) {
  const Thumbnail = game.thumbnail ?? DefaultThumbnail;
  return <Thumbnail />;
}

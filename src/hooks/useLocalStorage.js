// SPDX-License-Identifier: Apache-2.0

import { useEffect, useState } from 'react';

/**
 * useState that mirrors its value into localStorage.
 * Falls back to in-memory state when storage is blocked or holds invalid JSON.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable (private mode, quota). Keep playing in memory.
    }
  }, [key, value]);

  return [value, setValue];
}

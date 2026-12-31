// SPDX-License-Identifier: Apache-2.0

import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep the license file in the production output alongside the code it covers.
function copyLicenseFiles() {
  let outDir = 'dist';
  return {
    name: 'copy-license-files',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    writeBundle() {
      copyFileSync(new URL('./LICENSE', import.meta.url), resolve(outDir, 'LICENSE'));
    },
  };
}

export default defineConfig({
  plugins: [react(), copyLicenseFiles()],
});

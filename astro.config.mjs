/**
 * @license
 * Copyright (c) 2026 Xue Studios LLC
 * SPDX-License-Identifier: Apache-2.0
 */
import { defineConfig } from "astro/config";
import remarkOim from "@oim-media/remark-oim";

export default defineConfig({
  site: "https://mark.oim.media",
  markdown: {
    remarkPlugins: [
      [
        remarkOim,
        {
          allowDynamicColors: true,
          className: "mark-oim-figure",
        },
      ],
    ],
  },
});

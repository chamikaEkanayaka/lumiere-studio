import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Lock Turbopack to this folder when a parent directory has its own lockfile (e.g. home).
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;

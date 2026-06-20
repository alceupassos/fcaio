import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Evita o aviso de "workspace root" causado por lockfiles em diretórios pais.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;

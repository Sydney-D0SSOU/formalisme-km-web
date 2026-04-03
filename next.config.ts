import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Accès dev depuis un autre appareil sur le réseau local (stack frames / overlay). */
  allowedDevOrigins: ["192.168.100.13"],
};

export default nextConfig;

import type { NextConfig } from "next";
import { parseEnvironment } from "./src/lib/env/config";

// Validate at build/start without serializing process.env into browser bundles.
parseEnvironment(process.env);

const nextConfig: NextConfig = {
  distDir:
    process.env.LUMO_BUILD_DIR === ".next-account-test"
      ? ".next-account-test"
      : ".next",
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/login/email",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

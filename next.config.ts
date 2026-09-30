import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This project already has its own agent-guidance system in .agents/rules/;
  // avoid a second, conflicting one at the repo root.
  agentRules: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  async headers() {
    // Only the headers that are safe to set before a hosting target is
    // chosen. HSTS needs a confirmed HTTPS deployment (a wrong `preload`
    // is hard to undo) and a strict CSP needs testing against Next's
    // inline hydration scripts — both deferred to launch, see
    // PROJECT_STATUS.md.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

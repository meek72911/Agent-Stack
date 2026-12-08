/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["legacy.ts", "tsx", "ts", "jsx", "js"],
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/register",
        destination: "/signup",
        permanent: true,
      },
      {
        source: "/dashboard",
        destination: "/dashboard/overview",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      process.env.API_URL ||
      ""; // Fallback to same-origin or handled by environment validation

    if (!apiUrl) {
      console.warn("NEXT_PUBLIC_API_URL is not defined. Rewrites might fail.");
      return [];
    }

    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiUrl}/api/v1/:path*`,
      },
    ];
  },
};

// Keep the agent platform available to maintainers while exporting the public library.
const libraryConfig = {
  output: "export",
  trailingSlash: true,
  pageExtensions: ["library.tsx", "library.ts"],
  eslint: {
    dirs: ["app/page.library.tsx", "app/layout.library.tsx", "app/guides", "app/tools", "components/tool-library", "lib/tool-library"],
  },
  typescript: { tsconfigPath: "tsconfig.library.json" },
  reactStrictMode: true,
};

module.exports = process.env.AGENTSTACK_LEGACY_PLATFORM === "1" ? nextConfig : libraryConfig;

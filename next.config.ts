import type { NextConfig } from "next";
import { REMOVED_CLUBS } from "./src/lib/removedClubs";

const nextConfig: NextConfig = {
  images: {
    // A klubképeket előre 600x450-re vágjuk és saját magunk hostoljuk, ezért nincs szükség a Vercel
    // képátalakítására, ami az ingyenes keretet (havi 5000 átalakítás) gyorsan elfogyasztja.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
      },
      {
        protocol: "https",
        hostname: "aimeetup.hu",
      },
    ],
  },
  async redirects() {
    return REMOVED_CLUBS.flatMap((club) => [
      { source: `/klub/${club.id}`, destination: club.hu, permanent: true },
      { source: `/en/club/${club.id}`, destination: club.en, permanent: true },
    ]);
  },
};

export default nextConfig;

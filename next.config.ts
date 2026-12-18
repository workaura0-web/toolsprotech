import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
	output: "standalone",
	compress: true,
	async redirects() {
		return [
			{
				source: "/tools/page-authority-checker",
				destination: "/tools",
				statusCode: 301,
			},
		];
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
				],
			},
			{
				source: "/_next/static/:path*",
				headers: [
					{
						key: "Cache-Control",
						value: isProd
							? "public, max-age=31536000, immutable"
							: "no-store, must-revalidate",
					},
				],
			},
			{
				source: "/feed.xml",
				headers: [
					{
						key: "Cache-Control",
						value: "public, s-maxage=3600, stale-while-revalidate=86400",
					},
				],
			},
			{
				source: "/sitemap.xml",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=0, s-maxage=60, must-revalidate",
					},
				],
			},
			{
				source: "/blog/:path*",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=0, s-maxage=60, must-revalidate",
					},
				],
			},
		];
	},
};

export default nextConfig;

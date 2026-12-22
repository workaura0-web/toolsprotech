import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { CATEGORY_HUBS } from "@/lib/category-hubs";
import { SITE_URL } from "@/lib/constant";
import { toolsData } from "@/lib/tools-data";

export const dynamic = "force-dynamic";

const highPriorityTools = new Set([
	"robots-generator",
	"adsense-calculator",
	"domain-age-checker",
	"domain-ip-lookup",
	"meta-tag-generator",
	"percentage-calculator",
	"bmi-calculator",
	"emi-calculator",
	"word-counter",
	"image-compressor",
	"pdf-merger",
	"qr-generator",
	"currency-converter",
	"password-strength-checker",
	"json-formatter",
]);

function parseDateString(dateStr: string | undefined, fallbackIso: string): Date {
	if (!dateStr) {
		return new Date(fallbackIso);
	}
	const utcParsed = Date.parse(`${dateStr} UTC`);
	if (!Number.isNaN(utcParsed)) {
		return new Date(utcParsed);
	}
	const parsed = Date.parse(dateStr);
	if (!Number.isNaN(parsed)) {
		return new Date(parsed);
	}
	return new Date(fallbackIso);
}

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = [
		{ route: "", lastModified: "2026-12-21T09:00:00Z" },
		{ route: "/about", lastModified: "2026-12-16T09:00:00Z" },
		{ route: "/blog", lastModified: "2026-12-21T09:00:00Z" },
		{ route: "/contact", lastModified: "2026-12-16T09:00:00Z" },
		{ route: "/terms", lastModified: "2026-11-20T08:00:00Z" },
		{ route: "/privacy", lastModified: "2026-12-16T09:00:00Z" },
		{ route: "/disclaimer", lastModified: "2026-11-22T08:00:00Z" },
		{ route: "/cookies", lastModified: "2026-12-16T09:00:00Z" },
		{ route: "/tools", lastModified: "2026-12-21T09:00:00Z" },
	];

	const categoryHubEntries = Object.values(CATEGORY_HUBS).map((hub) => ({
		url: `${SITE_URL}/tools/category/${hub.slug}`,
		lastModified: new Date("2026-12-21T09:00:00Z"),
		changeFrequency: "weekly" as const,
		priority: 0.85,
	}));

	const toolEntries = Object.values(toolsData).map((tool) => ({
		url: `${SITE_URL}/tools/${tool.slug}`,
		lastModified: parseDateString(tool.lastUpdated, "2026-12-21T09:00:00Z"),
		changeFrequency: "weekly" as const,
		priority: highPriorityTools.has(tool.slug) ? 0.85 : 0.75,
	}));

	return [
		...staticRoutes.map(({ route, lastModified }) => ({
			url: `${SITE_URL}${route}`,
			lastModified: new Date(lastModified),
			changeFrequency:
				route === ""
					? ("daily" as const)
					: route === "/blog" || route === "/tools"
						? ("weekly" as const)
						: ("monthly" as const),
			priority: route === "" ? 1.0 : route === "/tools" || route === "/blog" ? 0.9 : 0.6,
		})),
		...categoryHubEntries,
		...toolEntries,
		...blogPosts.map((post) => ({
			url: `${SITE_URL}/blog/${post.slug}`,
			lastModified: parseDateString(post.updatedAt || post.publishedAt, "2026-12-21T09:00:00Z"),
			changeFrequency: "monthly" as const,
			priority: 0.8,
		})),
	];
}

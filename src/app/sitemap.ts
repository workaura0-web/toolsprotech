import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/constant";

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
]);

const toolSlugs = [
	"meta-tag-generator", "favicon-generator", "domain-age-checker", "domain-ip-lookup",
	"wordpress-detector", "my-ip-address",
	"keyword-density-checker", "robots-generator", "sitemap-generator", "hashtag-generator",
	"whatsapp-link-generator", "percentage-calculator", "bmi-calculator", "emi-calculator",
	"age-calculator", "unit-converter", "gpa-converter", "currency-converter", "adsense-calculator",
	"password-generator", "qr-generator", "username-generator", "lorem-generator", "uuid-generator",
	"fake-data-generator", "caption-generator", "color-generator", "privacy-policy-generator",
	"terms-conditions-generator", "disclaimer-generator", "word-counter", "article-rewriter",
	"case-converter", "text-diff-checker", "text-originality-analyzer", "password-strength-checker", "typing-test",
	"url-safety-checker", "image-compressor", "image-resizer", "jpg-to-png", "png-to-jpg",
	"png-to-webp", "json-formatter", "base64", "pdf-compressor", "pdf-merger", "pdf-splitter",
	"slug-generator", "url-encoder-decoder",
];

function buildDistinctDate(baseIso: string, dayOffset: number): Date {
	const baseMs = Date.parse(baseIso);
	const offsetMs = dayOffset * 24 * 60 * 60 * 1000;
	return new Date(baseMs + offsetMs);
}

function parseBlogPublishedDate(publishedAt: string, fallbackIso: string): Date {
	const utcParsed = Date.parse(`${publishedAt} UTC`);
	if (!Number.isNaN(utcParsed)) {
		return new Date(utcParsed);
	}
	const parsed = Date.parse(publishedAt);
	if (!Number.isNaN(parsed)) {
		return new Date(parsed);
	}
	return new Date(fallbackIso);
}

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = [
		{ route: "", lastModified: "2026-12-02T09:00:00Z" },
		{ route: "/about", lastModified: "2026-11-28T10:00:00Z" },
		{ route: "/blog", lastModified: "2026-11-18T11:00:00Z" },
		{ route: "/contact", lastModified: "2026-11-25T12:00:00Z" },
		{ route: "/terms", lastModified: "2026-11-20T08:00:00Z" },
		{ route: "/privacy", lastModified: "2026-11-21T08:00:00Z" },
		{ route: "/disclaimer", lastModified: "2026-11-22T08:00:00Z" },
		{ route: "/cookies", lastModified: "2026-11-23T08:00:00Z" },
		{ route: "/tools", lastModified: "2026-12-01T14:00:00Z" },
	];

	return [
		...staticRoutes.map(({ route, lastModified }) => ({
			url: `${SITE_URL}${route}`,
			lastModified: new Date(lastModified),
			changeFrequency: route === "" ? ("daily" as const) : route === "/blog" ? ("weekly" as const) : ("monthly" as const),
			priority: route === "" ? 1.0 : route === "/tools" || route === "/blog" ? 0.9 : 0.6,
		})),
		...toolSlugs.map((slug, index) => ({
			url: `${SITE_URL}/tools/${slug}`,
			lastModified: buildDistinctDate("2026-08-15T10:00:00Z", index * 2),
			changeFrequency: "weekly" as const,
			priority: highPriorityTools.has(slug) ? 0.85 : 0.75,
		})),
		...blogPosts.map((post) => ({
			url: `${SITE_URL}/blog/${post.slug}`,
			lastModified: parseBlogPublishedDate(post.publishedAt, "2026-11-18T10:00:00Z"),
			changeFrequency: "monthly" as const,
			priority: 0.8,
		})),
	];
}

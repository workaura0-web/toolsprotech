import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/constant";

const highPriorityTools = new Set([
	"robots-generator",
	"adsense-calculator",
	"domain-age-checker",
	"domain-authority-checker",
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
	"domain-authority-checker", "page-authority-checker", "wordpress-detector", "my-ip-address",
	"keyword-density-checker", "robots-generator", "sitemap-generator", "hashtag-generator",
	"whatsapp-link-generator", "percentage-calculator", "bmi-calculator", "emi-calculator",
	"age-calculator", "unit-converter", "gpa-converter", "currency-converter", "adsense-calculator",
	"password-generator", "qr-generator", "username-generator", "lorem-generator", "uuid-generator",
	"fake-data-generator", "caption-generator", "color-generator", "privacy-policy-generator",
	"terms-conditions-generator", "disclaimer-generator", "word-counter", "article-rewriter",
	"case-converter", "text-diff-checker", "plagiarism-checker", "password-strength-checker", "typing-test",
	"url-safety-checker", "image-compressor", "image-resizer", "jpg-to-png", "png-to-jpg",
	"png-to-webp", "json-formatter", "base64", "pdf-compressor", "pdf-merger", "pdf-splitter",
];

function getFileModifiedDate(relativePaths: string[], fallbackIso: string): Date {
	for (const rel of relativePaths) {
		try {
			const stat = fs.statSync(path.join(process.cwd(), rel));
			if (stat.mtime instanceof Date && !Number.isNaN(stat.mtime.getTime())) {
				return stat.mtime;
			}
		} catch {
			// Check next candidate path
		}
	}
	return new Date(fallbackIso);
}

function parseBlogPublishedDate(publishedAt: string, fallback: Date): Date {
	const parsed = Date.parse(publishedAt);
	if (!Number.isNaN(parsed)) {
		return new Date(parsed);
	}
	return fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = [
		{ route: "", file: "src/app/page.tsx", fallback: "2026-11-15T00:00:00Z" },
		{ route: "/about", file: "src/app/about/page.tsx", fallback: "2026-10-01T00:00:00Z" },
		{ route: "/blog", file: "src/app/blog/page.tsx", fallback: "2026-10-15T00:00:00Z" },
		{ route: "/contact", file: "src/app/contact/page.tsx", fallback: "2026-09-20T00:00:00Z" },
		{ route: "/terms", file: "src/app/terms/page.tsx", fallback: "2026-09-01T00:00:00Z" },
		{ route: "/privacy", file: "src/app/privacy/page.tsx", fallback: "2026-09-01T00:00:00Z" },
		{ route: "/disclaimer", file: "src/app/disclaimer/page.tsx", fallback: "2026-09-01T00:00:00Z" },
		{ route: "/cookies", file: "src/app/cookies/page.tsx", fallback: "2026-09-01T00:00:00Z" },
		{ route: "/tools", file: "src/app/tools/page.tsx", fallback: "2026-11-10T00:00:00Z" },
	];

	const blogFileMtime = getFileModifiedDate(["src/lib/blog-posts.ts"], "2026-09-01T00:00:00Z");

	return [
		...staticRoutes.map(({ route, file, fallback }) => ({
			url: `${SITE_URL}${route}`,
			lastModified: getFileModifiedDate([file], fallback),
			changeFrequency: route === "" ? ("daily" as const) : route === "/blog" ? ("weekly" as const) : ("monthly" as const),
			priority: route === "" ? 1.0 : route === "/tools" || route === "/blog" ? 0.9 : 0.6,
		})),
		...toolSlugs.map((slug) => ({
			url: `${SITE_URL}/tools/${slug}`,
			lastModified: getFileModifiedDate(
				[`src/app/tools/${slug}/client.tsx`, `src/app/tools/${slug}/page.tsx`],
				"2026-10-01T00:00:00Z"
			),
			changeFrequency: "weekly" as const,
			priority: highPriorityTools.has(slug) ? 0.85 : 0.75,
		})),
		...blogPosts.map((post) => ({
			url: `${SITE_URL}/blog/${post.slug}`,
			lastModified: parseBlogPublishedDate(post.publishedAt, blogFileMtime),
			changeFrequency: "monthly" as const,
			priority: 0.8,
		})),
	];
}

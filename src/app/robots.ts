import { SITE_URL } from "@/lib/constant";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "GPTBot",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "OAI-SearchBot",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "ChatGPT-User",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "ClaudeBot",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "PerplexityBot",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
			{
				userAgent: "Google-Extended",
				allow: "/",
				disallow: ["/api/", "/private/"],
			},
		],
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
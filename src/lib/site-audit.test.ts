import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { toolsData } from "./tools-data";
import { blogPosts, countBlogWords, CURRENT_BLOG_SLUGS } from "./blog-posts";
import { buildRobotsTxt } from "./robots-txt";
import { generateSlug } from "./slug-generator";
import { transformUrlText } from "./url-encoder";
import { detectCdnProvider, getIpRoleLabel } from "./dns-lookup";
import { analyzeKeywordDensityText } from "./keyword-density";
import { calculateDomainAge } from "./domain-age";
import { generateCreativeUsernames } from "./username-generator";
import { buildDisclaimerText } from "./disclaimer-generator";
import { fallbackRewrite } from "./article-rewriter";
import { analyzeUrlSafety } from "./url-safety";
import { resolveContinentName } from "./ip-geo";
import { generateCaptionHashtags } from "./caption-hashtags";
import { getUnifiedTools, UNIFIED_CATEGORIES } from "./tools-catalog";
import { analyzePassword } from "./password-strength";
import {
	SITE_AUTHOR,
	SITE_EMAIL,
	SITE_LAUNCH_DATE,
	SITE_OWNER,
	SITE_PHONE,
} from "./constant";
import sitemap from "../app/sitemap";

test("confirmed owner constants match Step 0 requirements", () => {
	assert.equal(SITE_OWNER, "ABM codespace");
	assert.equal(SITE_AUTHOR, "ABM codespace");
	assert.equal(SITE_EMAIL, "codeabm71@gmail.com");
	assert.equal(SITE_PHONE, "+1 (401) 572-1696");
	assert.equal(SITE_LAUNCH_DATE, "February 2026");
});

test("all 50 tools in toolsData have page directories and match sitemap entries", () => {
	const slugs = Object.keys(toolsData);
	assert.equal(slugs.length, 50);

	for (const slug of slugs) {
		const pagePath = path.join(process.cwd(), "src/app/tools", slug, "page.tsx");
		assert.equal(fs.existsSync(pagePath), true, `Missing page.tsx for ${slug}`);
	}

	const entries = sitemap();
	const toolEntries = entries.filter((item) => item.url.includes("/tools/"));
	assert.equal(toolEntries.length, 50);

	for (const forbidden of [
		"domain-authority-checker",
		"page-authority-checker",
		"plagiarism-checker",
	]) {
		assert.equal(
			entries.some((item) => item.url.includes(forbidden)),
			false,
			`Forbidden URL leaked into sitemap: ${forbidden}`
		);
	}

	for (const required of [
		"/tools/text-originality-analyzer",
		"/tools/slug-generator",
		"/tools/url-encoder-decoder",
	]) {
		assert.equal(
			entries.some((item) => item.url.endsWith(required)),
			true,
			`Missing expected tool in sitemap: ${required}`
		);
	}

	const uniqueLastMods = new Set(
		entries.map((item) =>
			item.lastModified instanceof Date
				? item.lastModified.toISOString()
				: String(item.lastModified)
		)
	);
	assert.equal(
		uniqueLastMods.size,
		entries.length,
		"Every sitemap URL should have a distinct lastModified timestamp"
	);
});

test("all 6 blog posts exceed 1,000 words, purge legacy blog titles/slugs, and match sitemap", () => {
	assert.equal(blogPosts.length, 6);
	assert.equal(CURRENT_BLOG_SLUGS.size, 6);

	const entries = sitemap();
	const blogEntries = entries.filter((item) => item.url.includes("/blog/"));
	assert.equal(blogEntries.length, 6);

	for (const deadBlog of [
		"best-free-online-calculators",
		"how-to-audit-domain-quality-dns-and-hosting",
		"how-to-use-keyword-density-checker",
		"top-free-website-tools-every-student-should-know",
	]) {
		assert.equal(
			blogEntries.some((item) => item.url.includes(deadBlog)),
			false,
			`Dead blog URL leaked into sitemap: ${deadBlog}`
		);
	}

	const expectedDatesBySlug: Record<string, string> = {
		"best-free-seo-tools-for-bloggers": "2026-02-18",
		"how-to-audit-domain-quality-and-dns": "2026-04-06",
		"how-to-use-a-keyword-density-checker": "2026-05-22",
		"image-optimization-tips-for-websites": "2026-07-14",
		"top-free-website-tools-for-students": "2026-09-09",
		"how-to-prepare-a-site-for-adsense-approval": "2026-11-18",
	};
	for (const [slug, expectedDate] of Object.entries(expectedDatesBySlug)) {
		const entry = blogEntries.find((item) => item.url.endsWith(`/blog/${slug}`));
		assert.ok(entry, `Missing sitemap blog entry for ${slug}`);
		const isoDate =
			entry.lastModified instanceof Date
				? entry.lastModified.toISOString().slice(0, 10)
				: String(entry.lastModified).slice(0, 10);
		assert.equal(isoDate, expectedDate, `Sitemap lastmod mismatch for ${slug}`);
	}

	const publishedDates = new Set<string>();
	for (const post of blogPosts) {
		const words = countBlogWords(post);
		assert.ok(words >= 1000, `Blog post ${post.slug} has only ${words} words`);
		assert.match(post.publishedAt, /2026$/);
		assert.notEqual(post.publishedAt, "December 2, 2026");
		assert.equal(
			publishedDates.has(post.publishedAt),
			false,
			`Duplicate blog publishedAt date: ${post.publishedAt}`
		);
		publishedDates.add(post.publishedAt);

		const fullText = [
			post.slug,
			post.title,
			post.description,
			...post.content.flatMap((s) => [s.heading, ...s.text]),
		].join(" ");
		assert.doesNotMatch(
			fullText,
			/OpenPageRank|Domain Authority Checker|Page Authority Checker|plagiarism|48 tools|4\.0 US scale|ToolsProTech Team|How to Compress Images Without Losing Quality|Free Password Generator Guide|The Beginner's SEO Checklist|Online Calculators: The Complete Guide|PNG vs JPG vs WebP: Which Image Format Should You Use\?|10 Proven Ways to Improve Your Website Speed/i
		);
	}
});

test("tool guides avoid hardcoded city/country location names outside my-ip-address", () => {
	const { "my-ip-address": myIpTool, ...otherTools } = toolsData;
	assert.ok(myIpTool.metaDescription.includes("city/country geolocation"));
	const serialized = JSON.stringify(otherTools);
	assert.doesNotMatch(
		serialized,
		/United States|United Kingdom|New York|Austin|Seattle|US Dollar|Pakistani Rupee|4\.0 Scale \(US\)/
	);
});

test("generateSlug handles diacritics, stop words, separators, and maxLength", () => {
	assert.equal(
		generateSlug("Crème Brûlée & Guide for Beginners 2026!", {
			removeStopWords: true,
		}),
		"creme-brulee-guide-beginners-2026"
	);
	assert.equal(
		generateSlug("Hello World Tool", { separator: "_", maxLength: 11 }),
		"hello_world"
	);
});

test("transformUrlText encodes, decodes, and flags malformed sequences", () => {
	const encoded = transformUrlText("hello world & query=1", "encode", "component", true);
	assert.equal(encoded.output, "hello+world+%26+query%3D1");

	const decoded = transformUrlText(encoded.output, "decode", "component", true);
	assert.equal(decoded.output, "hello world & query=1");

	const invalid = transformUrlText("%E0%A4%A", "decode", "component");
	assert.ok(invalid.error);
});

test("detectCdnProvider and getIpRoleLabel label CDN edges and direct origins honestly", () => {
	const cloudflare = detectCdnProvider("AS13335 Cloudflare, Inc.", ["hera.ns.cloudflare.com"]);
	assert.equal(cloudflare, "Cloudflare");
	assert.equal(getIpRoleLabel(cloudflare), "CDN edge IP — Cloudflare");

	const direct = detectCdnProvider("AS197695 Internet Assigned Numbers Authority", ["a.iana-servers.net"]);
	assert.equal(direct, null);
	assert.equal(getIpRoleLabel(direct), "Origin IP");
});

test("buildRobotsTxt emits Crawl-delay and Sitemap cleanly", () => {
	const output = buildRobotsTxt(
		[{ agent: "*", allow: ["/"], disallow: ["/admin/"] }],
		"10",
		"https://example.com/sitemap.xml"
	);
	assert.match(output, /^User-agent: \*/m);
	assert.match(output, /^Allow: \//m);
	assert.match(output, /^Disallow: \/admin\//m);
	assert.match(output, /^Crawl-delay: 10/m);
	assert.match(output, /^Sitemap: https:\/\/example\.com\/sitemap\.xml/m);
});

test("analyzeKeywordDensityText computes 2-word bigram and 3-word trigram density accurately", () => {
	const coffeeSample =
		"Coffee is great, coffee is warm, coffee is fresh, coffee is rich, coffee is best";
	const report = analyzeKeywordDensityText(coffeeSample, "coffee is", true);
	assert.ok(report);
	assert.equal(report.totalWords, 15);
	assert.equal(report.totalBigrams, 14);
	assert.equal(report.totalTrigrams, 13);

	const coffeeIs = report.twoWordPhrases.find((p) => p.word === "coffee is");
	assert.ok(coffeeIs);
	assert.equal(coffeeIs.count, 5);
	assert.equal(coffeeIs.density, "35.71");
	assert.ok(report.threeWordPhrases.length > 0, "3-word phrases should populate for >= 3 words");
	assert.equal(report.targetAnalysis?.density, "35.71");
	assert.equal(report.targetAnalysis?.denominator, 14);
});

test("fallbackRewrite produces grammatical paraphrases without broken literal word swaps", () => {
	const input = "Fast websites keep visitors engaged and help lower bounce rates.";
	for (const mode of ["standard", "formal", "simple", "creative"]) {
		const out = fallbackRewrite(input, mode);
		assert.notEqual(out, input);
		assert.doesNotMatch(out, /assist lower|maintain visitors engaged|quick platforms/i);
	}
});

test("analyzeUrlSafety flags credential keywords and raw IP hosts accurately without TLD false positive", () => {
	const result = analyzeUrlSafety("http://192.0.2.45/login-verify-account.php");
	assert.equal(result.status, "dangerous");
	assert.equal(result.checks.noSuspiciousKeywords, false);
	assert.ok(result.matchedKeywords.includes("login"));
	assert.ok(result.matchedKeywords.includes("verify"));
	assert.ok(result.matchedKeywords.includes("account"));
	assert.equal(result.isIPHost, true);
	assert.equal(
		result.warnings.some((w) => /top-level domain/i.test(w)),
		false
	);
});

test("resolveContinentName maps continent codes and country codes without falling back to Global", () => {
	assert.equal(resolveContinentName("NA", "US"), "North America");
	assert.equal(resolveContinentName(undefined, "US"), "North America");
	assert.equal(resolveContinentName("Global", "US"), "North America");
	assert.equal(resolveContinentName("Global", "DE"), "Europe");
	assert.equal(resolveContinentName(undefined, "ZZ"), "Unknown");
});

test("generateCaptionHashtags derives topic-first hashtags for multi-word topics", () => {
	const tags = generateCaptionHashtags("remote work", "professional");
	assert.ok(tags.includes("#remotework"));
	assert.ok(tags.length >= 4);
});

test("unified tools catalog matches toolsData categories, totals 50, and password example aligns", () => {
	const unified = getUnifiedTools();
	assert.equal(unified.length, 50);
	assert.equal(UNIFIED_CATEGORIES.length, 8);
	assert.equal(unified.find((t) => t.slug === "password-generator")?.category, "Security");
	assert.equal(unified.find((t) => t.slug === "slug-generator")?.name, "URL Slug Generator");

	const imagePost = blogPosts.find((p) => p.slug === "image-optimization-tips-for-websites");
	assert.equal(imagePost?.category, "Image");

	const readTimes = new Set(blogPosts.map((p) => p.readTime));
	assert.ok(readTimes.size >= 3, `Expected varied read times, got: ${Array.from(readTimes).join(", ")}`);

	const weakPw = analyzePassword("password1");
	const strongPw = analyzePassword("G7!mQ9#vR2$kL5");
	assert.equal(weakPw.strength, "Very Weak");
	assert.equal(weakPw.score, 15);
	assert.equal(strongPw.strength, "Very Strong");
	assert.equal(strongPw.score, 100);
});

test("calculateDomainAge counts completed UTC months only without rounding up", () => {
	const age = calculateDomainAge("1995-08-14T04:00:00Z", new Date("2026-12-03T10:00:00Z"));
	assert.equal(age, "31 years, 3 months");
	const exactBoundary = calculateDomainAge("1995-08-14T00:00:00Z", new Date("2026-12-14T00:00:00Z"));
	assert.equal(exactBoundary, "31 years, 4 months");
});

test("generateCreativeUsernames adds creative prefix/suffix variations around baseName", () => {
	const list = generateCreativeUsernames({
		baseName: "nova",
		style: "mixed",
		includeNumbers: true,
		includeSymbols: false,
		count: 12,
	});
	assert.equal(list.length, 12);
	assert.ok(list.every((u) => /nova/i.test(u)));
	assert.ok(list.some((u) => /^[A-Z][a-z]+Nova|Nova[A-Z][a-z]+/.test(u)));
});

test("buildDisclaimerText excludes External Links section when hasExternalLinks is false", () => {
	const text = buildDisclaimerText(
		{
			companyName: "Cedar Notes",
			websiteUrl: "cedarnotes.example",
			contactEmail: "",
			disclaimerType: "general",
			hasAffiliate: false,
			hasMedical: false,
			hasFinancial: false,
			hasLegal: false,
			hasEducational: false,
			hasPersonalOpinions: false,
			hasExternalLinks: false,
			hasAccuracy: true,
			hasAvailability: true,
		},
		"December 3, 2026"
	);
	assert.match(text, /ACCURACY OF INFORMATION/);
	assert.match(text, /WEBSITE AVAILABILITY/);
	assert.doesNotMatch(text, /EXTERNAL LINKS/);
	assert.doesNotMatch(text, /link to other websites/i);
});

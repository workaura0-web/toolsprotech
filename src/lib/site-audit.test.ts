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

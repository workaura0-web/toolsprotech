import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { toolsData } from "./tools-data";
import { blogPosts, countBlogWords } from "./blog-posts";
import { buildRobotsTxt } from "./robots-txt";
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

test("all 48 tools in toolsData have page directories and match sitemap entries", () => {
	const slugs = Object.keys(toolsData);
	assert.equal(slugs.length, 48);

	for (const slug of slugs) {
		const pagePath = path.join(process.cwd(), "src/app/tools", slug, "page.tsx");
		assert.equal(fs.existsSync(pagePath), true, `Missing page.tsx for ${slug}`);
	}

	const entries = sitemap();
	const toolEntries = entries.filter((item) => item.url.includes("/tools/"));
	assert.equal(toolEntries.length, 48);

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

	assert.equal(
		entries.some((item) => item.url.endsWith("/tools/text-originality-analyzer")),
		true
	);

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

test("all 6 blog posts exceed 1,000 words, have distinct 2026 dates, and omit removed tools", () => {
	assert.equal(blogPosts.length, 6);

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
			/OpenPageRank|Domain Authority Checker|Page Authority Checker|plagiarism|50 tools|\bfifty\b/i
		);
	}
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

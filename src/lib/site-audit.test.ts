import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { toolsData } from "./tools-data";
import { blogPosts, countBlogWords, CURRENT_BLOG_SLUGS, getRelatedBlogPosts } from "./blog-posts";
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
import { buildTermsAndConditions } from "./terms-generator";
import { formatHslString, formatRgbString } from "./color-utils";
import {
	DEFAULT_DISPLAY_CURRENCY,
	DISPLAY_CURRENCIES,
	formatCurrencyAmount,
	formatConvertedCurrencyValue,
	normalizeDisplayCurrency,
} from "./currency";
import {
	SITE_AUTHOR,
	SITE_EMAIL,
	SITE_LAUNCH_DATE,
	SITE_OWNER,
	SITE_PHONE,
} from "./constant";
import sitemap from "../app/sitemap";

function collectSourceFiles(dir: string): string[] {
	const results: string[] = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...collectSourceFiles(fullPath));
		} else if (/\.(ts|tsx)$/.test(entry.name)) {
			results.push(fullPath);
		}
	}
	return results;
}

test("confirmed owner constants match Step 0 requirements", () => {
	assert.equal(SITE_OWNER, "ABM codespace");
	assert.equal(SITE_AUTHOR, "ABM codespace");
	assert.equal(SITE_EMAIL, "codeabm71@gmail.com");
	assert.equal(SITE_PHONE, "+1 (401) 572-1696");
	assert.equal(SITE_LAUNCH_DATE, "February 2026");
});

test("all 50 tools in toolsData have page directories, matching client H1s, and genuine sitemap dates", () => {
	const slugs = Object.keys(toolsData);
	assert.equal(slugs.length, 50);

	for (const slug of slugs) {
		const pagePath = path.join(process.cwd(), "src/app/tools", slug, "page.tsx");
		assert.equal(fs.existsSync(pagePath), true, `Missing page.tsx for ${slug}`);

		const clientPath = path.join(process.cwd(), "src/app/tools", slug, "client.tsx");
		assert.equal(fs.existsSync(clientPath), true, `Missing client.tsx for ${slug}`);
		const clientSource = fs.readFileSync(clientPath, "utf8");
		const h1Match = clientSource.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
		assert.ok(h1Match, `Missing <h1> in ${slug}/client.tsx`);
		const normalizedH1 = h1Match[1]
			.replace(/\{[^}]*\}/g, "")
			.replace(/&amp;/g, "&")
			.replace(/\s+/g, " ")
			.trim();
		assert.equal(
			toolsData[slug].title,
			normalizedH1,
			`Title/H1 mismatch on ${slug}: data="${toolsData[slug].title}" vs client="${normalizedH1}"`
		);
	}

	assert.equal(toolsData["my-ip-address"].category, "Developer");

	const entries = sitemap();
	const hubEntries = entries.filter((item) => item.url.includes("/tools/category/"));
	assert.equal(hubEntries.length, 8, "Sitemap must include all 8 category hubs");
	const toolEntries = entries.filter(
		(item) => item.url.includes("/tools/") && !item.url.includes("/tools/category/")
	);
	assert.equal(toolEntries.length, 50);

	const distinctToolDates = new Set<string>();
	for (const entry of toolEntries) {
		const slug = entry.url.split("/tools/")[1];
		const expectedMs = Date.parse(`${toolsData[slug].lastUpdated} UTC`);
		assert.ok(!Number.isNaN(expectedMs), `Invalid lastUpdated for ${slug}`);
		const actualMs =
			entry.lastModified instanceof Date
				? entry.lastModified.getTime()
				: Date.parse(String(entry.lastModified));
		assert.equal(actualMs, expectedMs, `Sitemap date must match toolsData.${slug}.lastUpdated`);
		assert.ok(actualMs <= Date.parse("2026-12-22T23:59:59Z"), `Future sitemap date on ${slug}`);
		distinctToolDates.add(new Date(actualMs).toISOString().slice(0, 10));
	}
	assert.ok(distinctToolDates.size >= 1, "Tool update dates should be valid ISO dates");
});

test("all 42 blog posts are unique, dated honestly in 2026, restore domain-authority guide, and match sitemap", () => {
	assert.equal(blogPosts.length, 42);
	assert.equal(CURRENT_BLOG_SLUGS.size, 42);
	assert.equal(CURRENT_BLOG_SLUGS.has("how-to-prepare-a-site-for-adsense-approval"), false);
	assert.equal(CURRENT_BLOG_SLUGS.has("how-to-check-domain-authority"), true);

	const entries = sitemap();
	assert.equal(entries.length, 9 + 8 + 50 + 42, "Sitemap should list 9 static + 8 hubs + 50 tools + 42 blogs");
	const blogEntries = entries.filter((item) => item.url.includes("/blog/"));
	assert.equal(blogEntries.length, 42);

	for (const deadBlog of [
		"best-free-online-calculators",
		"how-to-audit-domain-quality-dns-and-hosting",
		"how-to-use-keyword-density-checker",
		"top-free-website-tools-every-student-should-know",
		"how-to-prepare-a-site-for-adsense-approval",
	]) {
		assert.equal(
			blogEntries.some((item) => item.url.includes(deadBlog)),
			false,
			`Dead blog URL leaked into sitemap: ${deadBlog}`
		);
	}

	// All 42 blog posts must have Tools Referenced, FAQs, and exactly 3 distinct related articles
	for (const post of blogPosts) {
		assert.ok(
			post.relatedTools && post.relatedTools.length >= 1,
			`Blog post ${post.slug} is missing relatedTools`
		);
		assert.ok(
			post.faqs && post.faqs.length >= 2,
			`Blog post ${post.slug} is missing FAQs`
		);
		const related = getRelatedBlogPosts(post, 3);
		assert.equal(related.length, 3, `Blog post ${post.slug} should return 3 related articles`);
		assert.equal(new Set(related.map((r) => r.slug)).size, 3, `Duplicate related posts on ${post.slug}`);
		assert.ok(related.every((r) => r.slug !== post.slug), `Self-link in related posts on ${post.slug}`);
	}

	// Verify newest-first ordering by updatedAt || publishedAt
	for (let i = 1; i < blogPosts.length; i += 1) {
		const prevTs = Date.parse(`${blogPosts[i - 1].updatedAt || blogPosts[i - 1].publishedAt} UTC`);
		const currTs = Date.parse(`${blogPosts[i].updatedAt || blogPosts[i].publishedAt} UTC`);
		assert.ok(
			prevTs >= currTs,
			`Blog order out of sequence at index ${i}: ${blogPosts[i - 1].slug} (${prevTs}) before ${blogPosts[i].slug} (${currTs})`
		);
	}

	const originalEight = new Set([
		"best-free-seo-tools-for-bloggers",
		"how-to-audit-domain-quality-and-dns",
		"how-to-use-a-keyword-density-checker",
		"image-optimization-tips-for-websites",
		"top-free-website-tools-for-students",
		"http-cache-control-etag-guide",
		"dns-propagation-anycast-ttl-explained",
		"accessible-typography-contrast-forms",
	]);
	const maxAllowedDateMs = Date.parse("2026-12-22T23:59:59Z");
	const minLaunchDateMs = Date.parse("2026-02-01T00:00:00Z");
	const publishedDates = new Set<string>();
	const updatedDateCounts = new Map<string, number>();
	const toolSlugSet = new Set(Object.keys(toolsData));

	for (const post of blogPosts) {
		const words = countBlogWords(post);
		if (originalEight.has(post.slug)) {
			assert.ok(words >= 900, `Original blog post ${post.slug} has only ${words} words (expected >= 900)`);
		} else {
			assert.ok(words >= 550, `New blog post ${post.slug} has only ${words} words (expected >= 550)`);
		}
		assert.match(post.publishedAt, /2026$/);
		assert.notEqual(post.publishedAt, "December 2, 2026");
		const pubMs = Date.parse(`${post.publishedAt} UTC`);
		assert.ok(!Number.isNaN(pubMs), `Invalid publishedAt on ${post.slug}: ${post.publishedAt}`);
		assert.ok(pubMs >= minLaunchDateMs, `publishedAt before launch on ${post.slug}: ${post.publishedAt}`);
		assert.ok(pubMs <= maxAllowedDateMs, `Future publishedAt on ${post.slug}: ${post.publishedAt}`);
		assert.equal(
			publishedDates.has(post.publishedAt),
			false,
			`Duplicate blog publishedAt date: ${post.publishedAt}`
		);
		publishedDates.add(post.publishedAt);

		const effectiveDateStr = post.updatedAt || post.publishedAt;
		const effectiveMs = Date.parse(`${effectiveDateStr} UTC`);
		assert.ok(!Number.isNaN(effectiveMs), `Invalid updatedAt on ${post.slug}: ${effectiveDateStr}`);
		assert.ok(effectiveMs >= pubMs, `updatedAt before publishedAt on ${post.slug}: ${effectiveDateStr} < ${post.publishedAt}`);
		assert.ok(effectiveMs <= maxAllowedDateMs, `Future updatedAt on ${post.slug}: ${effectiveDateStr}`);
		if (post.updatedAt) {
			updatedDateCounts.set(post.updatedAt, (updatedDateCounts.get(post.updatedAt) || 0) + 1);
		}

		const entry = blogEntries.find((item) => item.url.endsWith(`/blog/${post.slug}`));
		assert.ok(entry, `Missing sitemap blog entry for ${post.slug}`);
		const sitemapMs =
			entry.lastModified instanceof Date
				? entry.lastModified.getTime()
				: Date.parse(String(entry.lastModified));
		assert.equal(
			sitemapMs,
			effectiveMs,
			`Sitemap lastmod must match ${post.slug} updatedAt/publishedAt (${effectiveDateStr})`
		);

		for (const toolRef of post.relatedTools || []) {
			assert.equal(toolSlugSet.has(toolRef.slug), true, `Broken tool link in ${post.slug}: ${toolRef.slug}`);
		}
		for (const relSlug of post.relatedPostSlugs || []) {
			assert.equal(CURRENT_BLOG_SLUGS.has(relSlug), true, `Broken blog link in ${post.slug}: ${relSlug}`);
		}

		const fullText = [
			post.slug,
			post.title,
			post.description,
			post.directAnswer || "",
			...post.content.flatMap((s) => [s.heading, ...s.text]),
		].join(" ");
		assert.doesNotMatch(
			fullText,
			/OpenPageRank|Domain Authority Checker|Page Authority Checker|plagiarism|48 tools|4\.0 US scale|ToolsProTech Team|Lexical Checker|Remove Extra Spaces/i
		);
		// Ensure no article pairs Article Rewriter with Text Originality Analyzer
		if (/Article Rewriter/i.test(fullText)) {
			assert.doesNotMatch(fullText, /Text Originality Analyzer/i);
		}
	}

	// Ensure updatedAt dates are honestly spread across Nov/Dec 2026
	for (const [dateStr, count] of updatedDateCounts.entries()) {
		assert.ok(count <= 5, `Too many blogs (${count}) share updatedAt date "${dateStr}"`);
	}
	for (const recentDay of [
		"December 17, 2026",
		"December 18, 2026",
		"December 19, 2026",
		"December 20, 2026",
		"December 21, 2026",
	]) {
		const count = updatedDateCounts.get(recentDay) || 0;
		assert.ok(
			count >= 2 && count <= 3,
			`Expected 2-3 blogs updated on ${recentDay}, got ${count}`
		);
	}
});

test("Prompt 9 site-wide trust, AdSense policy, SSR, and hygiene rules pass", () => {
	assert.equal(fs.existsSync(path.join(process.cwd(), "src/app/loading.tsx")), false);
	assert.equal(fs.existsSync(path.join(process.cwd(), "src/app/tools/loading.tsx")), false);
	assert.equal(fs.existsSync(path.join(process.cwd(), "src/components/tool-screen-preview.tsx")), false);

	const privacySrc = fs.readFileSync(path.join(process.cwd(), "src/app/privacy/page.tsx"), "utf8");
	const cookiesSrc = fs.readFileSync(path.join(process.cwd(), "src/app/cookies/page.tsx"), "utf8");
	const bannerSrc = fs.readFileSync(path.join(process.cwd(), "src/components/cookie-consent.tsx"), "utf8");
	for (const src of [privacySrc, cookiesSrc, bannerSrc]) {
		assert.doesNotMatch(src, /Advertisements are not currently displayed/i);
	}
	assert.match(privacySrc, /adssettings\.google\.com/);
	assert.match(cookiesSrc, /aboutads\.info\/choices/);
	assert.match(privacySrc, /DART/i);
	assert.match(cookiesSrc, /AdSense/i);

	const robotsSrc = fs.readFileSync(path.join(process.cwd(), "src/app/robots.ts"), "utf8");
	for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
		assert.ok(robotsSrc.includes(bot), `robots.ts should explicitly allow ${bot}`);
	}

	const toolsMetaSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/tools-metadata.ts"), "utf8");
	assert.doesNotMatch(toolsMetaSrc, /offers:\s*\{|priceCurrency:\s*"USD"/);

	const footerSrc = fs.readFileSync(path.join(process.cwd(), "src/components/footer.tsx"), "utf8");
	assert.match(footerSrc, /Developed by \{SITE_OWNER\}/);

	const fakeDataSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/fake-data-generator/client.tsx"), "utf8");
	assert.doesNotMatch(fakeDataSrc, /birthDate|creditCard|case "password"/);

	const pdfSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/pdf-compressor/client.tsx"), "utf8");
	assert.doesNotMatch(pdfSrc, /Zero Document Corruption Guarantee/);

	const rewriterSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/article-rewriter/client.tsx"), "utf8");
	assert.doesNotMatch(rewriterSrc, /article spinners/i);

	const navLoaderSrc = fs.readFileSync(path.join(process.cwd(), "src/components/navigation-loader.tsx"), "utf8");
	assert.doesNotMatch(navLoaderSrc, /Loading ToolsProTech/);

	// Check no 555 phone numbers, synthetic company filler, or duplicate "Developed by ABM codespace" outside footer
	const srcFiles = collectSourceFiles(path.join(process.cwd(), "src")).filter(
		(file) => !file.endsWith(".test.ts")
	);
	for (const file of srcFiles) {
		const content = fs.readFileSync(file, "utf8");
		assert.doesNotMatch(content, /-555-|555-/, `Found 555 number in ${file}`);
		assert.doesNotMatch(
			content,
			/Cedar Notes|Northbridge Journal|Harborleaf Bakery|cedarnotes\.example|northbridge\.example|harborleaf\.example/i,
			`Found placeholder filler in ${file}`
		);
		if (!file.endsWith(path.join("components", "footer.tsx"))) {
			assert.doesNotMatch(content, /Developed by (ABM codespace|\{SITE_OWNER\})/, `Found Developed by credit outside footer in ${file}`);
		}
	}

	const toolsPageSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/page.tsx"), "utf8");
	assert.doesNotMatch(toolsPageSrc, /Complete Tools Index/);

	const toolGuideSrc = fs.readFileSync(path.join(process.cwd(), "src/components/tool-guide.tsx"), "utf8");
	assert.match(toolGuideSrc, /Maintained by: \{tool\.author\}/);

	const blogSlugSrc = fs.readFileSync(path.join(process.cwd(), "src/app/blog/[slug]/page.tsx"), "utf8");
	assert.match(blogSlugSrc, /SITE_EMAIL/);

	const gpaSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/gpa-converter/client.tsx"), "utf8");
	assert.match(gpaSrc, /course\.grade \? course\.points\.toFixed\(1\) : "—"/);
});

test("tool guides avoid hardcoded city/country location names outside my-ip-address", () => {
	const { "my-ip-address": myIpTool, ...otherTools } = toolsData;
	assert.ok(myIpTool.title === "My IP Address");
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
	assert.equal(unified.find((t) => t.slug === "my-ip-address")?.category, "Developer");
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
			companyName: "ToolsProTech",
			websiteUrl: "https://toolsprotech.com",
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

test("display currency selector defaults to USD, formats all 5 currencies, and integrates across all money tools", () => {
	assert.equal(DEFAULT_DISPLAY_CURRENCY, "USD");
	assert.deepEqual(
		DISPLAY_CURRENCIES.map((c) => c.code),
		["USD", "PKR", "INR", "EUR", "GBP"]
	);

	assert.equal(normalizeDisplayCurrency("pkr"), "PKR");
	assert.equal(normalizeDisplayCurrency("unknown"), "USD");

	assert.equal(formatCurrencyAmount(500000, "USD"), "$500,000");
	assert.equal(formatCurrencyAmount(500000, "PKR"), "Rs 5,00,000");
	assert.equal(formatCurrencyAmount(500000, "INR"), "₹5,00,000");
	assert.equal(formatCurrencyAmount(500000, "EUR"), "€500,000");
	assert.equal(formatCurrencyAmount(500000, "GBP"), "£500,000");
	assert.equal(
		formatCurrencyAmount(100, "USD", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
		"$100.00"
	);
	assert.equal(
		formatCurrencyAmount(100, "PKR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
		"Rs 100.00"
	);
	assert.equal(formatConvertedCurrencyValue(3000, "PKR", "Rs"), "Rs 3,000.00");

	const calculatorsSrc = fs.readFileSync(
		path.join(process.cwd(), "src/lib/tools-data/calculators.ts"),
		"utf8"
	);
	assert.doesNotMatch(calculatorsSrc, /formatted in ₹ INR|en-IN INR formatting/);

	for (const slug of ["emi-calculator", "adsense-calculator", "currency-converter"]) {
		const clientSrc = fs.readFileSync(
			path.join(process.cwd(), "src/app/tools", slug, "client.tsx"),
			"utf8"
		);
		assert.match(clientSrc, /CurrencySelector/, `Missing CurrencySelector in ${slug}`);
		assert.match(clientSrc, /useDisplayCurrency/, `Missing useDisplayCurrency in ${slug}`);
	}
});

test("Prompt 10: password strength enforces short/pattern caps, sequential Terms numbering, color formats, canonical names, and footer/directory alignment", () => {
	// 1. Password strength scoring
	const pass1 = analyzePassword("pass1");
	assert.ok(pass1);
	assert.equal(pass1.strength, "Weak");
	assert.ok(pass1.score <= 20, `Expected pass1 score <= 20, got ${pass1.score}`);

	const shortAlpha = analyzePassword("abcde");
	assert.ok(shortAlpha);
	assert.equal(shortAlpha.strength, "Very Weak");
	assert.ok(shortAlpha.score <= 20);

	const singleTypeLong = analyzePassword("mxkpqrstvw");
	assert.ok(singleTypeLong);
	assert.equal(singleTypeLong.strength, "Weak");
	assert.ok(singleTypeLong.score < 40);

	const under12StrongAttempt = analyzePassword("Abcd5690!");
	assert.ok(under12StrongAttempt);
	assert.ok(under12StrongAttempt.score < 80, "Under-12 password must not be Strong");

	const passphrase = analyzePassword("Tr0ub4dor&3xample!");
	assert.ok(passphrase);
	assert.ok(passphrase.score >= 80, `Expected >= 80, got ${passphrase.score}`);
	assert.ok(["Strong", "Very Strong"].includes(passphrase.strength));

	// 2. Sequential Terms & Conditions numbering with arbitrary optional toggles
	const cases = [
		{
			hasUserAccounts: false,
			hasPayments: false,
			hasSubscriptions: false,
			hasUserContent: false,
			hasThirdPartyServices: false,
			hasAnalytics: false,
			hasCookies: false,
			hasAgeRestriction: false,
		},
		{
			hasUserAccounts: true,
			hasPayments: false,
			hasSubscriptions: false,
			hasUserContent: false,
			hasThirdPartyServices: true,
			hasAnalytics: false,
			hasCookies: true,
			hasAgeRestriction: false,
		},
		{
			hasUserAccounts: true,
			hasPayments: true,
			hasSubscriptions: true,
			hasUserContent: true,
			hasThirdPartyServices: true,
			hasAnalytics: true,
			hasCookies: true,
			hasAgeRestriction: true,
		},
	];
	for (const toggles of cases) {
		const doc = buildTermsAndConditions(
			{
				companyName: "ToolsProTech",
				websiteUrl: "https://toolsprotech.com",
				contactEmail: "codeabm71@gmail.com",
				businessType: "website",
				minAge: "13",
				...toggles,
			},
			"December 16, 2026"
		);
		const numbers = Array.from(doc.matchAll(/^(\d+)\.\s+[A-Z]/gm)).map((m) => Number(m[1]));
		assert.ok(numbers.length >= 10);
		assert.deepEqual(
			numbers,
			numbers.map((_, idx) => idx + 1),
			`Non-sequential section numbering detected: ${numbers.join(",")}`
		);
	}

	// 3. Color RGB & HSL formatting
	assert.equal(formatRgbString("#3B82F6"), "rgb(59, 130, 246)");
	assert.equal(formatHslString("#3B82F6"), "hsl(217, 91%, 60%)");

	// 4. Footer uses exact 8 categories without legacy merged names
	const footerSrc = fs.readFileSync(path.join(process.cwd(), "src/components/footer.tsx"), "utf8");
	assert.doesNotMatch(footerSrc, /PDF & Images|Text & Security|Calculators|>\s*SEO Tools\s*</);
	for (const cat of UNIFIED_CATEGORIES) {
		assert.ok(footerSrc.includes(cat) || footerSrc.includes("UNIFIED_CATEGORIES"), `Missing category ${cat}`);
	}

	// 5. Canonical tool names in homepage/about/my-ip-address
	for (const rel of [
		"src/app/page.tsx",
		"src/app/about/page.tsx",
		"src/app/tools/my-ip-address/client.tsx",
	]) {
		const content = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
		assert.doesNotMatch(
			content,
			/WordPress Detector(?!\s+(?:Theme|&amp;\s+Theme))|Article Rewriter(?!\s+(?:&|&amp;)\s+Paraphraser)/
		);
	}

	// 6. /tools category summaries do not misplace color palettes in Developer or captions/test data in Generator
	const toolsPageSrc = fs.readFileSync(path.join(process.cwd(), "src/app/tools/page.tsx"), "utf8");
	const devLine = toolsPageSrc.match(/Developer:\s*"([^"]+)"/)?.[1] || "";
	const genLine = toolsPageSrc.match(/Generator:\s*"([^"]+)"/)?.[1] || "";
	assert.doesNotMatch(devLine, /color palette/i);
	assert.doesNotMatch(genLine, /caption|sample test/i);
});

test("SEO/AIO/AEO Master Audit: all 42 blog WebPs, all 50 tool WebPs, metadata lengths, zero meta keywords, and clean fake-data", () => {
	assert.equal(blogPosts.length, 42);
	for (const post of blogPosts) {
		assert.match(post.image.src, /^\/images\/blog\/[a-z0-9-]+\.webp$/);
		assert.equal(post.image.width, 1200);
		assert.equal(post.image.height, 675);
		assert.ok(post.image.alt.trim().length >= 20, `Missing descriptive alt on ${post.slug}`);

		const filePath = path.join(process.cwd(), "public", post.image.src.replace(/^\//, ""));
		assert.equal(fs.existsSync(filePath), true, `Missing WebP asset for ${post.slug}: ${filePath}`);
		const stat = fs.statSync(filePath);
		assert.ok(stat.size > 0 && stat.size < 150 * 1024, `${post.slug} WebP exceeds 150 KB: ${stat.size} bytes`);
	}

	const toolEntries = Object.values(toolsData);
	assert.equal(toolEntries.length, 50);
	for (const tool of toolEntries) {
		assert.ok(
			tool.metaTitle.length >= 50 && tool.metaTitle.length <= 60,
			`${tool.slug} metaTitle length ${tool.metaTitle.length} outside 50-60: "${tool.metaTitle}"`
		);
		assert.ok(
			tool.metaDescription.length >= 140 && tool.metaDescription.length <= 160,
			`${tool.slug} metaDescription length ${tool.metaDescription.length} outside 140-160`
		);
		assert.ok(tool.directAnswer && tool.directAnswer.length >= 120, `Missing directAnswer on ${tool.slug}`);
		assert.ok(tool.comparisonTable && tool.comparisonTable.rows.length >= 2, `Missing comparisonTable on ${tool.slug}`);
		assert.ok(tool.faqs.length >= 5, `${tool.slug} has only ${tool.faqs.length} FAQs (expected >= 5)`);
		for (const guide of tool.relatedGuides || []) {
			assert.equal(CURRENT_BLOG_SLUGS.has(guide.slug), true, `Broken relatedGuide in ${tool.slug}: ${guide.slug}`);
		}
		const toolImgPath = path.join(process.cwd(), "public/images/tools", `${tool.slug}.webp`);
		assert.equal(fs.existsSync(toolImgPath), true, `Missing tool WebP for ${tool.slug}`);
		const toolImgStat = fs.statSync(toolImgPath);
		assert.ok(toolImgStat.size > 0 && toolImgStat.size < 150 * 1024, `${tool.slug} tool WebP exceeds 150 KB`);
	}

	for (const rel of ["src/app/layout.tsx", "src/app/tools/page.tsx", "src/lib/tools-metadata.ts"]) {
		const content = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
		assert.doesNotMatch(content, /\bkeywords\s*:/, `Remove deprecated keywords meta from ${rel}`);
	}

	const adsTxt = fs.readFileSync(path.join(process.cwd(), "public/ads.txt"), "utf8").trim();
	assert.equal(adsTxt, "google.com, pub-7588044687720129, DIRECT, f08c47fec0942fa0");

	const fakeDataTool = toolsData["fake-data-generator"];
	assert.ok(fakeDataTool);
	const serialized = JSON.stringify(fakeDataTool);
	assert.doesNotMatch(serialized, /\baddresses?\b/i);
});

import type { UnifiedCategory } from "./tools-catalog";

export interface CategoryHubInfo {
	slug: string;
	category: UnifiedCategory;
	h1: string;
	metaTitle: string;
	metaDescription: string;
	directAnswer: string;
	introParagraphs: string[];
	faqs: Array<{ question: string; answer: string }>;
	featuredGuideSlugs: string[];
}

export const CATEGORY_HUBS: Record<string, CategoryHubInfo> = {
	seo: {
		slug: "seo",
		category: "SEO",
		h1: "Free SEO & Technical Audit Tools",
		metaTitle: "Free SEO Tools for Bloggers & Sites | ToolsProTech",
		metaDescription:
			"Audit robots.txt, XML sitemaps, meta tags, keyword density, domain age, DNS IPs, and WordPress footprints free in your browser—no account needed.",
		directAnswer:
			"ToolsProTech groups seven free SEO utilities in one hub: crawl-rule and sitemap generators, on-page meta and keyword density analyzers, domain age and DNS IP lookups, and a WordPress theme and plugin detector. Run technical checks before publishing without subscriptions, toolbars, or sign-up gates.",
		introParagraphs: [
			"Most organic search bottlenecks on independent sites come from simple technical oversights rather than missing enterprise software: accidental Disallow rules in robots.txt, missing or stale XML sitemaps, truncated meta titles, keyword repetition, or DNS records lingering on an old host after migration.",
			"Use the client-side generators and analyzers to draft compliant crawl files, Open Graph tags, and balanced phrase densities locally. When you need live external verification, the domain age, DNS IP, and WordPress inspection tools route queries through dedicated server endpoints so you can confirm registry dates, network ownership, and public CMS fingerprints directly.",
		],
		faqs: [
			{
				question: "Which free SEO tools should bloggers check before publishing a post?",
				answer:
					"Start with the Meta Tag Generator to confirm your title stays under 60 characters and your description fits 140–160 characters, check phrase repetition in the Keyword Density Checker, and verify crawl permissions with the Robots.txt Generator and XML Sitemap Generator after launch.",
			},
			{
				question: "Do any of these SEO utilities guarantee higher Google rankings?",
				answer:
					"No. Technical generators and audits remove indexing blockers and improve snippet clarity, but rankings depend on content usefulness, site speed, relevance, and links earned over time.",
			},
			{
				question: "Which SEO tools run locally versus on a server route?",
				answer:
					"Robots.txt Generator, XML Sitemap Generator, Meta Tag Generator, and Keyword Density Checker run 100% in your browser. Domain Age Checker, Domain IP Lookup, and WordPress Theme & Plugin Detector query public registries, DNS, or HTML via server API routes.",
			},
			{
				question: "Does ToolsProTech include a Domain Authority or Page Authority score?",
				answer:
					"No. Domain Authority and Page Authority are proprietary third-party vendor metrics, not Google ranking factors. Read our guide on how to evaluate domain quality using real registration, DNS, SSL, and content signals instead.",
			},
		],
		featuredGuideSlugs: [
			"best-free-seo-tools-for-bloggers",
			"how-to-check-domain-authority",
			"how-to-audit-domain-quality-and-dns",
			"how-to-use-a-keyword-density-checker",
		],
	},
	calculator: {
		slug: "calculator",
		category: "Calculator",
		h1: "Free Online Calculators & Converters",
		metaTitle: "Free Online Calculators & Converters | ToolsProTech",
		metaDescription:
			"Calculate loan EMIs, AdSense revenue, currency rates, percentages, BMI, exact age, GPA scales, and unit conversions free with multi-currency support.",
		directAnswer:
			"This hub brings together eight browser-based calculators covering loan amortization (EMI), Google AdSense earnings, live currency exchange, percentages, BMI, exact chronological age, GPA conversion, and scientific unit conversion. Money calculators support USD, PKR, INR, EUR, and GBP with USD as the default.",
		introParagraphs: [
			"Every calculator on ToolsProTech exposes the underlying mathematical formula alongside a worked example with real numbers so you can audit the output instead of trusting a black box. Financial calculators let you switch between USD, PKR, INR, EUR, and GBP directly inside the workspace, remembering your preferred symbol in local storage.",
			"All calculations except live foreign exchange rates execute directly inside your browser for instant updates on desktop or mobile. Treat EMI, AdSense, BMI, and GPA outputs as planning estimates and verify final terms with your lender, healthcare professional, ad network dashboard, or university registrar.",
		],
		faqs: [
			{
				question: "Which currencies are supported in the money calculators?",
				answer:
					"EMI Calculator, AdSense Revenue Calculator, and Currency Converter include a built-in currency selector supporting USD ($), PKR (Rs), INR (₹), EUR (€), and GBP (£), defaulting to USD worldwide.",
			},
			{
				question: "Are currency exchange rates live or static?",
				answer:
					"The Currency Converter fetches public reference exchange rates via a server API route and clearly reports when live data is loaded or cached. Rates are informational and may differ from bank retail spreads.",
			},
			{
				question: "Can I verify how BMI, EMI, or percentage formulas work?",
				answer:
					"Yes. Each calculator page documents the exact formula, edge cases, worked numerical examples, and limitations right beneath the interactive calculator.",
			},
			{
				question: "Do calculator inputs get stored on a server?",
				answer:
					"No. Loan balances, ages, weights, grades, and percentages stay strictly inside your browser tab; only live currency lookups send the requested currency pair and amount to the exchange-rate route.",
			},
		],
		featuredGuideSlugs: [
			"top-free-website-tools-for-students",
			"how-loan-emi-amortization-works",
			"adsense-rpm-ctr-cpc-earnings-guide",
		],
	},
	text: {
		slug: "text",
		category: "Text",
		h1: "Free Text, Writing & Editing Utilities",
		metaTitle: "Free Text, Word Count & Writing Tools | ToolsProTech",
		metaDescription:
			"Count words, convert text cases, compare diffs, analyze lexical diversity, rewrite drafts, generate slugs and captions, and test typing speed online.",
		directAnswer:
			"ToolsProTech provides nine free writing and text utilities: Word Counter, Case Converter, Article Rewriter & Paraphraser, Text Originality Analyzer, Text Diff Checker, Typing Test, Caption Generator, Lorem Ipsum Generator, and URL Slug Generator. Eight execute completely in your browser with instant results.",
		introParagraphs: [
			"Clean writing workflows depend on fast, predictable transformations: checking word and character limits before submitting a form, converting titles into hyphenated URL slugs, spotting line-level differences between two contract revisions, or measuring sentence variety without risking sensitive drafts on unknown platforms.",
			"Notice the honest distinction built into this category: Text Originality Analyzer performs local lexical diversity and two-document overlap checks inside your browser—it does not search live web indexes for plagiarism. Only Article Rewriter & Paraphraser optionally calls a server API route when refining longer prose.",
		],
		faqs: [
			{
				question: "Does Text Originality Analyzer scan the internet for copied content?",
				answer:
					"No. It runs locally in your browser to measure unique-word ratio, repeated phrases, and exact overlap between two texts you paste side by side.",
			},
			{
				question: "Which text tool produces clean SEO-friendly URLs?",
				answer:
					"Use the URL Slug Generator to strip punctuation, transliterate accented characters, optionally remove English stop words, and enforce length caps with hyphen or underscore separators.",
			},
			{
				question: "Can developers convert variable names with Case Converter?",
				answer:
					"Yes. Case Converter switches seamlessly between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case.",
			},
			{
				question: "Are pasted drafts saved by ToolsProTech?",
				answer:
					"Eight of the nine text tools never transmit your input over the network. Only Article Rewriter & Paraphraser submits text when you press rewrite.",
			},
		],
		featuredGuideSlugs: [
			"accessible-typography-contrast-forms",
			"how-to-use-a-keyword-density-checker",
			"top-free-website-tools-for-students",
		],
	},
	image: {
		slug: "image",
		category: "Image",
		h1: "Free Image Compression & Conversion Tools",
		metaTitle: "Free Image Compression & WebP Tools | ToolsProTech",
		metaDescription:
			"Compress JPG/PNG/WebP images, resize pixels, generate favicons, build WCAG color palettes, and convert formats locally in browser memory—zero uploads.",
		directAnswer:
			"This hub includes seven client-side image and color tools: Image Compressor, Image Resizer, JPG to PNG, PNG to JPG, PNG to WebP, Favicon Generator, and Color Palette Generator. Every conversion uses HTML5 Canvas directly on your device so photos and icons are never uploaded to a server.",
		introParagraphs: [
			"Oversized images are the most common cause of slow Largest Contentful Paint (LCP) scores on blogs, product pages, and portfolios. Resizing images to match rendered container dimensions and exporting modern WebP files routinely cuts transfer weight by 40%–75% without visibly softening sharp details.",
			"Because every tool in this category runs inside browser memory via standard Canvas APIs, confidential product mockups, screenshots, and brand assets stay strictly on your computer or phone. Download optimized assets, favicon packs, or accessible WCAG color tokens instantly with zero watermarks.",
		],
		faqs: [
			{
				question: "Are my images uploaded to a server during compression or conversion?",
				answer:
					"No. All seven image and color tools process pixels locally inside your browser using HTML5 Canvas and download the output directly from local memory.",
			},
			{
				question: "Should I use WebP, JPG, or PNG for website images?",
				answer:
					"Use WebP for most blog photos and UI graphics for smaller payloads, JPG as a fallback for photography where transparency is unnecessary, and PNG when lossless crisp edges or alpha transparency are required.",
			},
			{
				question: "Can I check text color contrast with the Color Generator?",
				answer:
					"Yes. Color Palette Generator outputs HEX, RGB, and HSL values alongside WCAG contrast ratios so you can verify accessible foreground-to-background pairings.",
			},
			{
				question: "Does PNG to JPG preserve transparency?",
				answer:
					"No. The JPEG specification does not support an alpha channel, so transparent pixels flatten onto a clean background color during conversion.",
			},
		],
		featuredGuideSlugs: [
			"image-optimization-tips-for-websites",
			"accessible-typography-contrast-forms",
			"webp-vs-png-vs-jpeg-core-web-vitals",
		],
	},
	pdf: {
		slug: "pdf",
		category: "PDF",
		h1: "Free Private PDF Merger, Splitter & Compressor",
		metaTitle: "Free PDF Merger, Splitter & Compressor | ToolsProTech",
		metaDescription:
			"Merge multiple PDFs, split custom page ranges, and compress large PDF files directly inside your browser—no file uploads, no watermarks, no sign-ups.",
		directAnswer:
			"ToolsProTech provides three client-side PDF tools: PDF Merger, PDF Splitter, and PDF Compressor. All document operations execute locally inside your browser tab using JavaScript PDF object libraries, keeping contracts, invoices, resumes, and study packets completely private with zero server uploads or watermarks.",
		introParagraphs: [
			"Email gateways and application portals still enforce strict attachment caps, often rejecting anything over 5 MB or 10 MB. Uploading tax forms, resumes, or signed agreements to unknown cloud converters creates avoidable privacy exposure when modern browsers can reorganize and rebuild PDF byte streams locally.",
			"Use PDF Merger to combine ordered packets into one file, PDF Splitter to extract single pages or custom ranges like 1-3, 7, 10-12, and PDF Compressor to rebalance embedded streams and object structures. Note that already-compressed scanned PDFs may shrink less than image-heavy slide exports.",
		],
		faqs: [
			{
				question: "Do PDF files ever leave my device?",
				answer:
					"No. Merging, splitting, and compressing happen locally inside your browser memory. Nothing is uploaded, stored, or watermarked on a remote server.",
			},
			{
				question: "Why did my scanned PDF shrink only slightly?",
				answer:
					"PDFs that already contain heavily compressed JPEG scans or pure vector text have limited redundant data. Best reductions occur on documents with uncompressed images or bloated metadata.",
			},
			{
				question: "Can I extract non-contiguous page ranges?",
				answer:
					"Yes. PDF Splitter accepts individual page numbers and hyphenated ranges so you can pull exact sections without splitting every page manually.",
			},
			{
				question: "Is there a daily file limit or watermark?",
				answer:
					"No. All three PDF utilities run free without account logins, daily caps, or watermarks. Practical size limits depend only on your device's available RAM.",
			},
		],
		featuredGuideSlugs: [
			"top-free-website-tools-for-students",
			"how-to-reduce-pdf-file-size-safely",
		],
	},
	security: {
		slug: "security",
		category: "Security",
		h1: "Free Password & URL Security Utilities",
		metaTitle: "Free Password & URL Safety Tools | ToolsProTech",
		metaDescription:
			"Generate cryptographic passwords, score passphrase entropy accurately, and inspect suspicious phishing links free inside your browser—no stored data.",
		directAnswer:
			"This hub contains three focused browser-side security utilities: Password Generator (using window.crypto.getRandomValues), Password Strength Checker (calculating realistic entropy with strict caps on short or common passwords), and URL Safety Checker (flagging IP-based hosts, suspicious schemes, and credential phishing patterns).",
		introParagraphs: [
			"Strong account hygiene starts with unique, high-entropy credentials and careful inspection of unfamiliar links. Using Math.random() for passwords is cryptographically weak, and overly generous strength meters lull users into keeping five-character strings—so our tools enforce Web Crypto randomness and strict penalties for short lengths and dictionary patterns.",
			"All three security utilities run completely inside your browser tab. Generated passwords and tested strings are never logged or sent across the network, and URL Safety Checker evaluates URL structure locally without automatically fetching potentially malicious pages.",
		],
		faqs: [
			{
				question: "How does the Password Generator create random characters?",
				answer:
					"It calls the browser's cryptographically secure Web Crypto API (crypto.getRandomValues) rather than Math.random(), producing unpredictable character selections across uppercase, lowercase, digits, and symbols.",
			},
			{
				question: "Why do short passwords with mixed characters still score Weak?",
				answer:
					"Entropy grows exponentially with length. Any password under 8 characters is capped at Weak or Very Weak (score ≤ 20) because modern offline cracking rigs exhaust short keyspaces in seconds regardless of symbol mix.",
			},
			{
				question: "Does URL Safety Checker visit the link I paste?",
				answer:
					"No. It parses URL syntax locally—checking protocol, IP-literal hosts, excessive subdomains, encoded obfuscation, and phishing keywords—so you do not trigger tracking pixels or drive-by downloads.",
			},
			{
				question: "Should I test my real production password here?",
				answer:
					"Although checks execute locally in your browser without network requests, the safest habit is testing structural equivalents of your password patterns rather than pasting live credentials into any web page.",
			},
		],
		featuredGuideSlugs: [
			"password-entropy-passphrases-guide",
			"how-to-spot-phishing-urls-safely",
		],
	},
	developer: {
		slug: "developer",
		category: "Developer",
		h1: "Free Developer, Encoding & Data Tools",
		metaTitle: "Free Developer & JSON/UUID Tools | ToolsProTech",
		metaDescription:
			"Format JSON, encode Base64 or URL strings, generate RFC 4122 UUID v4 IDs, build mock test data, and inspect your public IP address free online.",
		directAnswer:
			"ToolsProTech groups six everyday web-developer utilities in one hub: My IP Address, Base64 Encoder/Decoder, JSON Formatter & Validator, UUID Generator, Fake Data Generator, and URL Encoder/Decoder. Five operate locally in browser memory; My IP Address reads request network metadata through a server route.",
		introParagraphs: [
			"Debugging REST payloads, percent-encoded query parameters, and database seed fixtures should not require installing desktop packages or uploading internal API snippets to logged cloud sandboxes. These tools emphasize standards compliance—strict RFC 8259 JSON validation, RFC 4122 UUID v4 randomness, RFC 3986 percent encoding, and explicit UTF-8 Base64 conversion.",
			"Use Fake Data Generator strictly for non-production test fixtures containing clearly synthetic names, usernames, emails, and phone numbers. Never paste production API tokens, OAuth secrets, or customer PII into any online utility.",
		],
		faqs: [
			{
				question: "Which developer tools run strictly client-side?",
				answer:
					"Base64 Encoder/Decoder, JSON Formatter & Validator, UUID Generator, Fake Data Generator, and URL Encoder/Decoder execute inside your browser tab. Only My IP Address queries a server endpoint to read your public connection IP and ASN.",
			},
			{
				question: "Does Base64 handle Unicode characters and emojis safely?",
				answer:
					"Yes. Modern UTF-8 encoding wraps byte arrays cleanly so accented characters and multi-byte glyphs encode and decode without triggering Latin-1 btoa exceptions.",
			},
			{
				question: "Are generated UUIDs compliant with RFC 4122?",
				answer:
					"Yes. UUID Generator uses crypto.randomUUID() (with a Web Crypto fallback) to emit valid version 4 identifiers with fixed version and variant bits.",
			},
			{
				question: "Can I use Fake Data Generator for production accounts?",
				answer:
					"No. Generated records are synthetic placeholder fixtures for software testing, UI prototypes, and demos only.",
			},
		],
		featuredGuideSlugs: [
			"http-cache-control-etag-guide",
			"dns-propagation-anycast-ttl-explained",
			"json-formatting-validation-best-practices",
		],
	},
	generator: {
		slug: "generator",
		category: "Generator",
		h1: "Free Generators for Policies, QR & Social",
		metaTitle: "Free Policy, QR & Link Generators | ToolsProTech",
		metaDescription:
			"Create privacy policies, terms, disclaimers, QR codes, WhatsApp chat links, usernames, and topic hashtags free online—ready to customize and copy.",
		directAnswer:
			"This hub collects seven practical browser-based generators: Privacy Policy Generator, Terms & Conditions Generator, Disclaimer Generator, QR Code Generator, Username Generator, Hashtag Generator, and WhatsApp Link Generator. Every generator runs locally inside your browser so you can customize, preview, and download results without signing up.",
		introParagraphs: [
			"Small sites, freelancers, and local shops often need clean starter outputs fast—a static scannable QR code for a flyer, a click-to-chat wa.me URL with prefilled inquiry text, sequential Terms and Conditions drafts, or consistent brand usernames across social platforms.",
			"Legal template outputs (Privacy Policy, Terms & Conditions, Disclaimer) are structured starting drafts—never legal advice. Always replace placeholder business details, confirm actual cookie and advertising disclosures, and consult licensed counsel where regulated obligations apply.",
		],
		faqs: [
			{
				question: "Are generated Privacy Policies, Terms, and Disclaimers legally binding?",
				answer:
					"They are structured starter templates intended to accelerate drafting—not legal advice. Review every section carefully against your actual data flows, vendors, and regional laws before publishing.",
			},
			{
				question: "Do QR codes generated here expire or redirect through a tracker?",
				answer:
					"No. QR Code Generator builds static matrix barcodes encoding your URL, text, or Wi-Fi credentials directly inside the image, so they never expire or depend on a third-party redirect server.",
			},
			{
				question: "How should I format phone numbers in WhatsApp Link Generator?",
				answer:
					"Enter the full international digits with country code and no leading zeros, plus signs, spaces, or dashes (for example, 14015721696) to emit a valid https://wa.me/ link.",
			},
			{
				question: "Are generated usernames checked for live availability?",
				answer:
					"No. Username Generator creates structured, memorable variations locally in your browser. Verify availability directly on each social platform before launching a brand.",
			},
		],
		featuredGuideSlugs: [
			"website-privacy-policy-adsense-checklist",
			"static-vs-dynamic-qr-codes-guide",
		],
	},
};

export function getCategoryHub(slugOrCategory: string): CategoryHubInfo | undefined {
	return CATEGORY_HUBS[slugOrCategory.toLowerCase()];
}

export function getCategoryHubPath(category: string): string {
	return `/tools/category/${category.toLowerCase()}`;
}

export const ALL_CATEGORY_HUBS: CategoryHubInfo[] = Object.values(CATEGORY_HUBS);

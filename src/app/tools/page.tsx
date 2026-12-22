import type { Metadata } from "next";
import Link from "next/link";
import { toolsData } from "@/lib/tools-data";
import { SITE_NAME, SITE_URL } from "@/lib/constant";
import {
	Sparkles,
	ArrowRight,
} from "lucide-react";
import ToolsDirectoryClient from "./tools-directory-client";

export const metadata: Metadata = {
	title: `All 50 Free Online Tools Directory | ${SITE_NAME}`,
	description:
		"Browse all 50 free online tools for SEO, calculations, text formatting, image compression, PDF editing, security, and web development—no sign-up.",
	alternates: {
		canonical: `${SITE_URL}/tools`,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		url: `${SITE_URL}/tools`,
		title: `All 50 Free Online Tools Directory | ${SITE_NAME}`,
		description:
			"Browse all 50 free online tools for SEO, calculations, text formatting, image compression, PDF editing, security, and web development—no sign-up.",
		siteName: SITE_NAME,
		images: [
			{
				url: `${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`,
				width: 1200,
				height: 675,
				alt: `${SITE_NAME} directory of 50 free online tools`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: `All 50 Free Online Tools Directory | ${SITE_NAME}`,
		description:
			"Browse all 50 free online tools for SEO, calculations, text formatting, image compression, PDF editing, security, and web development.",
		images: [`${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`],
	},
};

const CATEGORY_SUMMARIES: Record<string, string> = {
	SEO: "Audit crawl rules, XML sitemaps, metadata, keyword density, domain registration dates, DNS records, and WordPress footprints.",
	Calculator: "Compute loan EMIs, AdSense earnings, exchange rates, percentages, BMI, exact age, GPAs, and measurement units.",
	Text: "Measure word counts, rewrite drafts, compare diffs, check lexical variety, generate captions and URL slugs, and test typing speed.",
	Image: "Resize dimensions, compress payloads, slice favicons, build color palettes, and convert between PNG, WebP, and JPG locally.",
	PDF: "Compress oversized PDF documents, merge multiple PDF files, and split custom page ranges directly in browser memory.",
	Security: "Generate cryptographic passwords, score passphrase strength, and inspect unfamiliar links before opening them.",
	Developer: "Format JSON, encode Base64 or URL strings, generate UUIDs and sample test data, and inspect your public IP.",
	Generator: "Build QR codes, WhatsApp chat links, usernames, hashtags, and starter privacy, terms, and disclaimer drafts.",
};

export default async function ToolsPage({
	searchParams,
}: {
	searchParams: Promise<{ category?: string }>;
}) {
	const { category } = await searchParams;
	const allTools = Object.values(toolsData);
	const categoryNames: string[] = Array.from(new Set(allTools.map((t) => t.category)));
	const validInitialCategory =
		category && categoryNames.includes(category) ? category : "All";

	const categorySummaries = categoryNames.map((name) => ({
		name,
		count: allTools.filter((t) => t.category === name).length,
		summary:
			CATEGORY_SUMMARIES[name] ||
			`Browse free browser-ready ${name.toLowerCase()} utilities.`,
	}));

	// Structured data for Google indexing (ItemList)
	const directorySchema = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: `All Free Online Tools – ${SITE_NAME}`,
		url: `${SITE_URL}/tools`,
		description:
			"Comprehensive collection of 50 free web tools for SEO, finance, productivity, and software development.",
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: allTools.length,
			itemListElement: allTools.map((t, idx) => ({
				"@type": "ListItem",
				position: idx + 1,
				name: t.title,
				url: `${SITE_URL}/tools/${t.slug}`,
				description: t.metaDescription,
			})),
		},
	};

	return (
		<main className="min-h-screen bg-slate-900 text-white">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }}
			/>

			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
				<div className="max-w-6xl mx-auto text-center">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
						<Sparkles className="w-4 h-4" />
						<span>50 Free Tools – Zero Signup & Unlimited Usage</span>
					</div>
					<h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
						Explore All Free Online Tools
					</h1>
					<p className="text-lg text-slate-400 max-w-2xl mx-auto">
						High-speed, browser-first tools for SEO optimization, financial calculations, PDF management, image conversion, and software development.
					</p>
				</div>
			</section>

			{/* Interactive Search & Categorized Tool Directory (Single Authoritative Grid) */}
			<section id="tools-directory" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<ToolsDirectoryClient tools={allTools} initialCategory={validInitialCategory} />
			</section>

			{/* Browse by Category Summary */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
				<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
					<div>
						<h2 className="text-2xl font-bold text-white">Browse by Tool Category</h2>
						<p className="text-sm text-slate-400 mt-1">
							Jump straight to any category above or read implementation walkthroughs on our{" "}
							<Link href="/blog" className="text-blue-400 hover:underline">
								guides blog
							</Link>
							.
						</p>
					</div>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{categorySummaries.map((cat) => (
						<Link
							key={cat.name}
							href={`/tools/category/${cat.name.toLowerCase()}`}
							className="group block p-5 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all"
						>
							<div className="flex items-center justify-between mb-2">
								<h3 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">
									{cat.name}
								</h3>
								<span className="text-xs font-medium text-blue-400">
									{cat.count} tools
								</span>
							</div>
							<p className="text-xs text-slate-400 leading-relaxed mb-3">
								{cat.summary}
							</p>
							<span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 group-hover:text-blue-400">
								<span>Open {cat.name} hub</span>
								<ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
							</span>
						</Link>
					))}
				</div>
			</section>
		</main>
	);
}
